const {
  ADMIN_EMAIL,
  jsonResponse,
  generateReference,
  escapeHtml,
  supabaseInsert,
  supabaseUpdateByRef,
  sendResendEmail
} = require('./_shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method Not Allowed' });
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const subject = String(body.subject || 'Consulta general').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !message || !body.privacy_accepted) {
      return jsonResponse(400, { ok: false, error: 'Complete todos los campos obligatorios y acepte la política de privacidad.' });
    }

    const referenceCode = generateReference('MSG');
    const record = {
      reference_code: referenceCode,
      name,
      email,
      subject,
      message,
      privacy_accepted: Boolean(body.privacy_accepted),
      status: 'nuevo'
    };

    const dbResult = await supabaseInsert('contact_messages', record);

    const adminMail = await sendResendEmail({
      to: ADMIN_EMAIL,
      subject: `[Contact CR ${referenceCode}] ${subject} — ${name}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;">
        <h3>Nouveau message de contact (${escapeHtml(referenceCode)})</h3>
        <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p><strong>Objet :</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message :</strong><br>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      </div>`,
      replyTo: email
    });

    const clientMail = await sendResendEmail({
      to: email,
      subject: `Hemos recibido su consulta (${referenceCode}) — Roc Visioncom Costa Rica`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#1b2a32;">
        <div style="background:#0b1f26;padding:20px;color:#fff;border-bottom:3px solid #c59b48;">
          <strong>ROC VISIONCOM • COSTA RICA FONDOS</strong>
        </div>
        <div style="padding:24px;border:1px solid #dce2e6;">
          <p>Estimado/a <strong>${escapeHtml(name)}</strong>,</p>
          <p>Confirmamos la recepción de su mensaje bajo la referencia <strong>${escapeHtml(referenceCode)}</strong>.</p>
          <p>Nuestro equipo atiende exclusivamente por correo electrónico desde <strong>${escapeHtml(ADMIN_EMAIL)}</strong>. Si no visualiza nuestra próxima respuesta en su bandeja principal, por favor revise su carpeta de <strong>Spam / Correo no deseado</strong>.</p>
        </div>
      </div>`,
      replyTo: ADMIN_EMAIL
    });

    if (dbResult.ok) {
      await supabaseUpdateByRef('contact_messages', referenceCode, {
        email_admin_sent: adminMail.ok,
        email_client_ack_sent: clientMail.ok
      });
    }

    return jsonResponse(201, {
      ok: true,
      referenceCode,
      supabaseSaved: dbResult.ok,
      emailAdminSent: adminMail.ok,
      emailClientSent: clientMail.ok
    });
  } catch (err) {
    return jsonResponse(500, { ok: false, error: err.message });
  }
};

