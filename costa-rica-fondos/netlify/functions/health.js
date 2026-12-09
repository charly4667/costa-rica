const { jsonResponse, SUPABASE_URL, SUPABASE_SECRET_KEY, RESEND_API_KEY, ADMIN_EMAIL } = require('./_shared');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return jsonResponse(405, { ok: false, error: 'Method Not Allowed' });
  }
  return jsonResponse(200, {
    status: 'ok',
    platform: 'netlify',
    service: 'Roc Visioncom Costa Rica Fondos',
    supabaseConfigured: Boolean(SUPABASE_URL && SUPABASE_SECRET_KEY),
    resendConfigured: Boolean(RESEND_API_KEY),
    adminEmail: ADMIN_EMAIL,
    rateAnnual: '2.00%'
  });
};

