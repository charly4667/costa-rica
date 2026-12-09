const {
  ADMIN_EMAIL,
  jsonResponse,
  generateReference,
  formatCurrency,
  supabaseInsert,
  supabaseUpdateByRef,
  sendResendEmail,
  buildClientAckHtml,
  buildAdminApplicationHtml
} = require('./_shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method Not Allowed' });
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const email = String(body.email || '').trim();
    const firstName = String(body.first_name || '').trim();
    const lastName = String(body.last_name || '').trim();
    const currency = body.currency === 'CRC' ? 'CRC' : 'USD';
    const amount = Number(body.requested_amount);
    const months = Number(body.duration_months);

    if (!email || !firstName || !lastName || !body.privacy_accepted || !body.terms_accepted) {
      return jsonResponse(400, { ok: false, error: 'Faltan campos obligatorios o consentimientos legales.' });
    }

    const minAmount = currency === 'USD' ? 5000 : 2575000;
    const maxAmount = currency === 'USD' ? 250000 : 128750000;
    if (!Number.isFinite(amount) || amount < minAmount || amount > maxAmount) {
      return jsonResponse(400, { ok: false, error: 'El monto solicitado está fuera del rango permitido (5.000 $ a 250.000 $).' });
    }

    const phone = String(body.phone || '').trim() || null;
    const referenceCode = generateReference('CR');
    const record = {
      reference_code: referenceCode,
      status: 'recibida',
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      identification_number: String(body.identification_number || '').trim() || null,
      province: String(body.province || '').trim(),
      canton: String(body.canton || '').trim() || null,
      occupation: String(body.occupation || '').trim(),
      purpose: String(body.purpose || '').trim(),
      monthly_income: Number(body.monthly_income) || 0,
      income_currency: body.income_currency === 'CRC' ? 'CRC' : 'USD',
      description: String(body.description || '').trim(),
      financing_type: String(body.financing_type || 'personal'),
      currency,
      requested_amount: amount,
      duration_months: months || 36,
      annual_rate: '2.00%',
      estimated_payment: Number(body.estimated_payment) || 0,
      estimated_total: Number(body.estimated_total) || 0,
      application_fee: Number(body.application_fee) || 0,
      privacy_accepted: Boolean(body.privacy_accepted),
      terms_accepted: Boolean(body.terms_accepted),
      terms_version: '2026-12-CR',
      campaign: 'Black Friday / Fin de Año 2%'
    };

    let dbResult = await supabaseInsert('applications', record);
    if (!dbResult.ok && JSON.stringify(dbResult.error || '').includes('phone')) {
      const { phone: _omitPhone, ...legacyRecord } = record;
      if (phone) {
        legacyRecord.description = `${legacyRecord.description}\n[Tel: ${phone}]`;
      }
      dbResult = await supabaseInsert('applications', legacyRecord);
    }

    const typeNames = {
      personal: 'Financiamiento Personal (2%)',
      business: 'Financiamiento Empresarial (2%)',
      project: 'Financiamiento de Proyectos (2%)'
    };
    const typeLabel = typeNames[record.financing_type] || record.financing_type;

    const adminMail = await sendResendEmail({
      to: ADMIN_EMAIL,
      subject: `[Roc Vision CR] Nouvelle demande ${referenceCode} — ${firstName} ${lastName}`,
      html: buildAdminApplicationHtml(record, referenceCode),
      replyTo: email
    });

    const clientMail = await sendResendEmail({
      to: email,
      subject: `Solicitud de préstamo ${referenceCode} — Evaluación en curso | Roc Visioncom`,
      html: buildClientAckHtml({
        name: `${firstName} ${lastName}`,
        referenceCode,
        typeLabel,
        amountFormatted: formatCurrency(record.requested_amount, currency),
        months: String(record.duration_months),
        paymentFormatted: formatCurrency(record.estimated_payment, currency)
      }),
      replyTo: ADMIN_EMAIL
    });

    if (dbResult.ok) {
      await supabaseUpdateByRef('applications', referenceCode, {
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

