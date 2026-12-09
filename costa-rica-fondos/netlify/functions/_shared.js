const crypto = require('crypto');

const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY || '';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@roc-visioncom.online';
const RESEND_FROM = process.env.RESEND_FROM || `Roc Visioncom Costa Rica <${ADMIN_EMAIL}>`;

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

function generateReference(prefix = 'CR') {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randPart}`;
}

function formatCurrency(amount, currency) {
  const num = Number(amount) || 0;
  if (currency === 'CRC') {
    return '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(num);
  }
  return '$' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(num) + ' USD';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function supabaseInsert(table, record) {
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    return { ok: false, error: 'Supabase credentials not configured' };
  }
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_SECRET_KEY,
        'Authorization': `Bearer ${SUPABASE_SECRET_KEY}`,
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(record)
    });
    const text = await response.text();
    let parsed = null;
    try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }
    if (!response.ok) {
      return { ok: false, status: response.status, error: parsed };
    }
    return { ok: true, data: parsed };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function supabaseUpdateByRef(table, referenceCode, patch) {
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/${table}?reference_code=eq.${encodeURIComponent(referenceCode)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_SECRET_KEY,
        'Authorization': `Bearer ${SUPABASE_SECRET_KEY}`
      },
      body: JSON.stringify(patch)
    });
  } catch (err) {
    console.error('Supabase patch error:', err.message);
  }
}

async function sendResendEmail({ to, subject, html, text, replyTo }) {
  if (!RESEND_API_KEY) {
    return { ok: false, error: 'Resend API key missing' };
  }
  const plainText = text || html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text: plainText,
        reply_to: replyTo || ADMIN_EMAIL
      })
    });
    const data = await response.json();
    if (!response.ok) {
      return { ok: false, status: response.status, error: data };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function buildClientAckHtml({ name, referenceCode, typeLabel, amountFormatted, months, paymentFormatted }) {
  return `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Acuse de recibo — Roc Visioncom Costa Rica</title></head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:'Segoe UI',Arial,sans-serif;color:#1b2a32;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="620" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border:1px solid #dce2e6;">
          <tr>
            <td style="background:#0b1f26;padding:28px 32px;border-bottom:3px solid #c59b48;">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c59b48;font-weight:700;">ROC VISIONCOM • COSTA RICA FONDOS</div>
              <h1 style="margin:8px 0 0;font-size:24px;color:#ffffff;font-weight:600;">Acuse de Recibo Oficial</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Estimado/a <strong>${escapeHtml(name)}</strong>,</p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">
                Confirmamos la recepción de su solicitud de financiamiento bajo nuestra <strong>Campaña Especial de Fin de Año (Tasa fija del 2,00% anual)</strong>. Su expediente ha sido registrado con la referencia:
              </p>
              <div style="background:#f8f9fa;border-left:4px solid #c59b48;padding:14px 18px;margin:0 0 24px;">
                <span style="font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#5a6b75;display:block;">Número de Expediente</span>
                <strong style="font-size:20px;color:#0b1f26;letter-spacing:1px;">${escapeHtml(referenceCode)}</strong>
              </div>
              <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px;margin-bottom:24px;">
                <tr style="border-bottom:1px solid #e6eaed;">
                  <td style="color:#5a6b75;">Modalidad</td>
                  <td align="right"><strong>${escapeHtml(typeLabel)}</strong></td>
                </tr>
                <tr style="border-bottom:1px solid #e6eaed;">
                  <td style="color:#5a6b75;">Monto solicitado</td>
                  <td align="right"><strong>${escapeHtml(amountFormatted)}</strong></td>
                </tr>
                <tr style="border-bottom:1px solid #e6eaed;">
                  <td style="color:#5a6b75;">Plazo</td>
                  <td align="right"><strong>${escapeHtml(months)} meses</strong></td>
                </tr>
                <tr style="border-bottom:1px solid #e6eaed;">
                  <td style="color:#5a6b75;">Tasa aplicada</td>
                  <td align="right"><strong style="color:#0b1f26;">2,00% anual fija</strong></td>
                </tr>
                <tr>
                  <td style="color:#5a6b75;">Cuota mensual estimada</td>
                  <td align="right"><strong style="color:#0b1f26;">${escapeHtml(paymentFormatted)}</strong></td>
                </tr>
              </table>
              <div style="background:#fff9ec;border:1px solid #e8d5a7;padding:16px;font-size:13px;line-height:1.6;color:#4a3d1c;margin-bottom:20px;">
                <strong>Canal exclusivo por correo electrónico:</strong> Roc Visioncom no realiza llamadas telefónicas ni atiende por WhatsApp o SMS. Toda evaluación y seguimiento se realiza únicamente desde <strong>${escapeHtml(ADMIN_EMAIL)}</strong>.<br><br>
                <strong>Importante:</strong> Por favor revise su carpeta de <strong>Spam / Correo no deseado</strong> y agregue nuestra dirección a sus contactos seguros para no perder nuestras respuestas.
              </div>
              <p style="margin:0;font-size:13px;color:#5a6b75;line-height:1.6;">
                Este acuse de recibo no constituye una aprobación definitiva. Nuestro equipo analizará la información proporcionada y le responderá por este mismo medio.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:#0b1f26;padding:20px 32px;color:#9bb0b8;font-size:12px;">
              © 2026 Roc Visioncom Costa Rica • Atención exclusiva: ${escapeHtml(ADMIN_EMAIL)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAdminApplicationHtml(payload, referenceCode) {
  const amountStr = formatCurrency(payload.requested_amount, payload.currency);
  const paymentStr = formatCurrency(payload.estimated_payment, payload.currency);
  const feeStr = formatCurrency(payload.application_fee, payload.currency);
  const totalStr = formatCurrency(payload.estimated_total, payload.currency);
  const fullName = `${payload.first_name} ${payload.last_name}`;

  const rows = [
    ['N° de dossier', referenceCode],
    ['Nom complet', fullName],
    ['Email du client', payload.email],
    ['Téléphone / WhatsApp', payload.phone || '—'],
    ['Cédula / DIMEX / ID', payload.identification_number || '—'],
    ['Province / Canton', `${payload.province} / ${payload.canton || '—'}`],
    ['Profession / Activité', payload.occupation],
    ['Objet du prêt', payload.purpose],
    ['Revenus mensuels', formatCurrency(payload.monthly_income, payload.income_currency || payload.currency)],
    ['Type de financement', payload.financing_type],
    ['Devise', payload.currency],
    ['Montant demandé', amountStr],
    ['Durée', `${payload.duration_months} mois`],
    ['Taux appliqué', '2,00 % annuel fixe'],
    ['Mensualité estimée', paymentStr],
    ['Coût total estimé', totalStr],
    ['Frais de dossier (1,5 %)', feeStr],
    ['Description du projet', payload.description],
    ['Consentement RGPD / Ley 8968', payload.privacy_accepted ? 'Oui' : 'Non']
  ];

  const trs = rows
    .map(([k, v]) => `<tr><td style="padding:8px 12px;border:1px solid #dce2e6;background:#f8f9fa;font-weight:600;width:38%;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #dce2e6;">${escapeHtml(v)}</td></tr>`)
    .join('');

  const copyPasteReply = `Estimado/a ${fullName},

Hemos analizado su solicitud de financiamiento registrada bajo el expediente ${referenceCode} por un monto de ${amountStr} a ${payload.duration_months} meses (cuota mensual estimada: ${paymentStr} con tasa fija del 2,00% anual).

Su perfil es elegible para continuar con la fase de formalización. Para avanzar rápidamente, le solicitamos preparar y enviarnos por este mismo correo únicamente los documentos indispensables:
1. Copia legible de su documento de identidad vigente (Cédula o DIMEX).
2. Comprobante básico de ingresos o de su actividad económica.
3. Los datos de la cuenta bancaria (número de cuenta IBAN y banco en Costa Rica) donde desea recibir el depósito del préstamo.

Una vez verificados estos elementos, procederemos con la emisión de su contrato y el detalle para el pago de los gastos de formalización (${feeStr}). Al quedar formalizada la suscripción y cubiertos dichos gastos, el desembolso se realiza mediante transferencia bancaria en un plazo de 1 a 24 horas.

Quedamos atentos a su respuesta por este mismo medio.

Atentamente,
Equipo Roc Vision — Costa Rica Fondos
${ADMIN_EMAIL}`;

  return `<div style="font-family:'Segoe UI',Arial,sans-serif;color:#1b2a32;max-width:700px;">
    <h2 style="color:#0b1f26;border-bottom:3px solid #c59b48;padding-bottom:10px;margin-bottom:16px;">
      Nouvelle Demande de Financement (FR) — ${escapeHtml(referenceCode)}
    </h2>
    <p style="font-size:13px;color:#4a5a63;margin-bottom:16px;">
      Astuce : Cliquez simplement sur <strong>Répondre</strong> dans votre boîte mail pour écrire directement au client (<code>${escapeHtml(payload.email)}</code>).
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;margin-bottom:26px;">${trs}</table>

    <div style="background:#f8f9fa;border:1px solid #c59b48;border-radius:8px;padding:20px;">
      <h3 style="margin:0 0 10px;color:#0b1f26;font-size:15px;">Modèle de réponse prêt à copier-coller (en espagnol pour le client) :</h3>
      <pre style="white-space:pre-wrap;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;line-height:1.6;background:#ffffff;border:1px solid #dce2e6;padding:16px;border-radius:6px;margin:0;color:#1b2a32;">${escapeHtml(copyPasteReply)}</pre>
    </div>
  </div>`;
}

module.exports = {
  ADMIN_EMAIL,
  SUPABASE_URL,
  SUPABASE_SECRET_KEY,
  RESEND_API_KEY,
  jsonResponse,
  generateReference,
  formatCurrency,
  escapeHtml,
  supabaseInsert,
  supabaseUpdateByRef,
  sendResendEmail,
  buildClientAckHtml,
  buildAdminApplicationHtml
};

