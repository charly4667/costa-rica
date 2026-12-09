const { jsonResponse, supabaseInsert } = require('./_shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method Not Allowed' });
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const currency = body.currency === 'CRC' ? 'CRC' : 'USD';
    const amount = Number(body.amount);
    const months = Number(body.months);
    const financingType = ['personal', 'business', 'project'].includes(body.financing_type)
      ? body.financing_type
      : 'personal';

    if (!Number.isFinite(amount) || !Number.isInteger(months) || months < 12 || months > 120) {
      return jsonResponse(400, { ok: false, error: 'Parámetros de simulación inválidos' });
    }

    const record = {
      currency,
      financing_type: financingType,
      amount,
      months,
      annual_rate: 0.02,
      monthly_payment: Number(body.monthly_payment) || 0,
      total_cost: Number(body.total_cost) || 0,
      total_interest: Number(body.total_interest) || 0,
      application_fee: Number(body.application_fee) || 0,
      campaign_code: 'FIN_DE_ANO_2PCT',
      client_ip: event.headers['x-nf-client-connection-ip'] || event.headers['x-forwarded-for'] || null
    };

    const dbRes = await supabaseInsert('simulations', record);
    return jsonResponse(201, { ok: true, savedToSupabase: dbRes.ok });
  } catch (err) {
    return jsonResponse(400, { ok: false, error: err.message });
  }
};

