/* ============================================================================
   Roc Visioncom Costa Rica Fondos — Frontend Logic & API Integration
   Rate: 2.00% fixed annual (Fin de Año) | Currencies: USD ($5,000–$250,000) & CRC
   Backend: Node.js + Supabase + Resend
   ============================================================================ */

const CONFIG = {
  fixedRate: 0.02, // 2.00% anual
  usdToCrc: 515,   // 1 USD = 515 CRC referencial
  feesRate: 0.015, // 1.50% gastos de formalización
  currencies: {
    USD: {
      code: 'USD',
      symbol: '$',
      min: 5000,
      max: 250000,
      step: 500,
      defaultVal: 25000,
      locale: 'en-US'
    },
    CRC: {
      code: 'CRC',
      symbol: '₡',
      min: 2575000,
      max: 128750000,
      step: 250000,
      defaultVal: 12875000,
      locale: 'es-CR'
    }
  },
  types: {
    personal: 'Financiamiento Personal (2,00%)',
    business: 'Financiamiento Empresarial (2,00%)',
    project: 'Financiamiento de Proyectos (2,00%)'
  }
};

const qs = s => document.querySelector(s);
const qsa = s => document.querySelectorAll(s);

function setButtonLoading(btn, isLoading, loadingText) {
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.originalHtml) {
      btn.dataset.originalHtml = btn.innerHTML;
    }
    btn.classList.add('is-loading');
    if (btn.tagName === 'BUTTON') btn.disabled = true;
    btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${loadingText || 'Procesando...'}</span>`;
  } else {
    btn.classList.remove('is-loading');
    if (btn.tagName === 'BUTTON') btn.disabled = false;
    if (btn.dataset.originalHtml) {
      btn.innerHTML = btn.dataset.originalHtml;
    }
  }
}

function setupNavigationFeedback() {
  qsa('a.button[href*="simulateur"], a.button[href*="formulaire"], a.nav-cta[href*="simulateur"]').forEach(link => {
    link.addEventListener('click', () => {
      setButtonLoading(link, true, 'Cargando...');
    });
  });
}

let currentCurrency = localStorage.getItem('roc_cr_fondos_currency') || 'USD';
if (!['USD', 'CRC'].includes(currentCurrency)) currentCurrency = 'USD';

function formatMoney(amount, currencyCode) {
  const code = currencyCode || currentCurrency;
  const n = Number.isFinite(amount) ? amount : 0;
  if (code === 'CRC') {
    return '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n);
  }
  return '$' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n) + ' USD';
}

function monthlyPayment(principal, months, rate) {
  const r = rate / 12;
  if (!principal || !months) return 0;
  return r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
}

function getSimulation() {
  try {
    return JSON.parse(localStorage.getItem('rocCrFondosSim') || 'null');
  } catch {
    return null;
  }
}

function saveSimulation(data) {
  localStorage.setItem('rocCrFondosSim', JSON.stringify({ ...data, createdAt: Date.now() }));
}

function setupMenu() {
  const btn = qs('.menu-toggle');
  const nav = qs('.main-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.textContent = '☰';
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupFaq() {
  qsa('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('active');
      qsa('.faq-item').forEach(el => el.classList.remove('active'));
      if (!isOpen) item.classList.add('active');
    });
  });
}

function setCurrency(curr) {
  if (!['USD', 'CRC'].includes(curr)) return;
  currentCurrency = curr;
  localStorage.setItem('roc_cr_fondos_currency', curr);

  qsa('.currency-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.curr === curr);
  });

  const cfg = CONFIG.currencies[curr];
  const prefix = qs('#currPrefix');
  const input = qs('#amount');
  const hint = qs('#amountRangeHint');

  if (prefix) prefix.textContent = cfg.symbol;
  if (input) {
    input.min = cfg.min;
    input.max = cfg.max;
    input.step = cfg.step;
    const val = Number(input.value);
    if (curr === 'CRC' && val < 2575000) {
      input.value = Math.min(cfg.max, Math.max(cfg.min, Math.round(val * CONFIG.usdToCrc)));
    } else if (curr === 'USD' && val > 250000) {
      input.value = Math.min(cfg.max, Math.max(cfg.min, Math.round(val / CONFIG.usdToCrc)));
    }
  }

  if (hint) {
    hint.textContent = curr === 'USD'
      ? 'Mínimo $5.000 USD — Máximo $250.000 USD'
      : 'Mínimo ₡2.575.000 CRC — Máximo ₡128.750.000 CRC';
  }

  updateCalculator();
}

function updateCalculator() {
  const amountInput = qs('#amount');
  if (!amountInput) return;

  const amount = Number(amountInput.value || 0);
  const months = Number(qs('#months')?.value || 36);
  const rate = CONFIG.fixedRate;
  const payment = monthlyPayment(amount, months, rate);
  const total = payment * months;
  const interest = Math.max(0, total - amount);
  const fees = amount * CONFIG.feesRate;

  const otherCurr = currentCurrency === 'USD' ? 'CRC' : 'USD';
  const otherPayment = currentCurrency === 'USD'
    ? payment * CONFIG.usdToCrc
    : payment / CONFIG.usdToCrc;

  const set = (id, value) => {
    const el = qs(id);
    if (el) el.textContent = value;
  };

  set('#monthlyPayment', formatMoney(payment, currentCurrency));
  set('#totalCost', formatMoney(total, currentCurrency));
  set('#totalInterest', formatMoney(interest, currentCurrency));
  set('#applicationFee', formatMoney(fees, currentCurrency));
  set('#currencyDisplay', currentCurrency === 'USD' ? 'USD ($)' : 'CRC (₡)');
  set('#secondaryEquivalent', `Equivalente referencial: ≈ ${formatMoney(otherPayment, otherCurr)} / mes`);

  const tbody = qs('#amortizationBody');
  if (tbody && amount > 0 && months > 0) {
    let balance = amount;
    let html = '';
    const limit = Math.min(months, 60);
    for (let i = 1; i <= limit; i++) {
      const interestPart = (balance * rate) / 12;
      const principalPart = Math.min(balance, payment - interestPart);
      balance = Math.max(0, balance - principalPart);
      html += `<tr>
        <td>${i}</td>
        <td>${formatMoney(payment, currentCurrency)}</td>
        <td>${formatMoney(principalPart, currentCurrency)}</td>
        <td>${formatMoney(interestPart, currentCurrency)}</td>
        <td>${formatMoney(balance, currentCurrency)}</td>
      </tr>`;
    }
    if (months > 60) {
      html += '<tr><td colspan="5" style="text-align:center;color:#a9bcc2;">Se muestran los primeros 60 meses.</td></tr>';
    }
    tbody.innerHTML = html;
  }
}

function setupCalculator() {
  const form = qs('#calculatorForm');
  if (!form) return;

  const urlType = new URLSearchParams(location.search).get('type');
  if (urlType && CONFIG.types[urlType]) {
    qs('#financingType').value = urlType;
  }

  qsa('.currency-btn').forEach(btn => {
    btn.addEventListener('click', () => setCurrency(btn.dataset.curr));
  });

  setCurrency(currentCurrency);

  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', updateCalculator);
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const cfg = CONFIG.currencies[currentCurrency];
    const amount = Number(qs('#amount').value);
    const months = Number(qs('#months').value);
    const type = qs('#financingType').value;

    const errBox = qs('#calcError');
    if (amount < cfg.min || amount > cfg.max || months < 12 || months > 120) {
      if (errBox) errBox.hidden = false;
      return;
    }
    if (errBox) errBox.hidden = true;

    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Procesando simulación...');

    const payment = monthlyPayment(amount, months, CONFIG.fixedRate);
    const total = payment * months;
    const interest = Math.max(0, total - amount);
    const fees = amount * CONFIG.feesRate;

    const simPayload = {
      currency: currentCurrency,
      financing_type: type,
      amount,
      months,
      rate: CONFIG.fixedRate,
      monthly_payment: Math.round(payment),
      total_cost: Math.round(total),
      total_interest: Math.round(interest),
      application_fee: Math.round(fees)
    };

    saveSimulation(simPayload);

    // Log simulation asynchronously to Supabase via backend
    try {
      await fetch('/api/simulations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(simPayload)
      });
    } catch {
      // Non-blocking
    }

    location.href = 'formulaire.html';
  });
}

function setupApplicationForm() {
  const form = qs('#applicationForm');
  if (!form) return;

  const sim = getSimulation();
  if (!sim) {
    const missing = qs('#missingSimulation');
    if (missing) missing.hidden = false;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    return;
  }

  const setSim = (key, val) => {
    const el = qs(`[data-sim="${key}"]`);
    if (el) el.textContent = val;
  };

  setSim('type', CONFIG.types[sim.type || sim.financing_type] || sim.financing_type);
  setSim('amount', formatMoney(sim.amount, sim.currency));
  setSim('months', `${sim.months} meses`);
  setSim('payment', formatMoney(sim.monthly_payment, sim.currency));

  const incomePrefix = qs('#incomeCurrencyPrefix');
  if (incomePrefix) incomePrefix.textContent = sim.currency === 'CRC' ? '₡' : '$';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const statusBox = qs('#applicationStatus');
    const showState = state => {
      if (!statusBox) return;
      statusBox.querySelectorAll('[data-state]').forEach(el => {
        el.hidden = el.dataset.state !== state;
      });
    };

    showState('sending');
    const loader = qs('#rvLoader');
    if (loader) loader.classList.add('active');
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Enviando solicitud...');

    const formData = new FormData(form);
    const payload = {
      first_name: formData.get('first_name'),
      last_name: formData.get('last_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      identification_number: formData.get('identification_number'),
      province: formData.get('province'),
      canton: formData.get('canton'),
      occupation: formData.get('occupation'),
      purpose: formData.get('purpose'),
      monthly_income: Number(formData.get('monthly_income')),
      income_currency: sim.currency,
      description: formData.get('description'),
      privacy_accepted: Boolean(formData.get('privacy_accepted')),
      terms_accepted: Boolean(formData.get('terms_accepted')),
      financing_type: sim.financing_type,
      currency: sim.currency,
      requested_amount: sim.amount,
      duration_months: sim.months,
      estimated_payment: sim.monthly_payment,
      estimated_total: sim.total_cost,
      application_fee: sim.application_fee
    };

    try {
      const response = await fetch('/api/application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Error en el servidor');
      }

      localStorage.setItem('rocCrFondosApplication', JSON.stringify({
        ...payload,
        referenceCode: result.referenceCode,
        emailClientSent: result.emailClientSent,
        submittedAt: new Date().toISOString()
      }));

      showState('success');
      setTimeout(() => {
        location.href = 'confirmation.html';
      }, 900);
    } catch (err) {
      console.error('Application error:', err);
      if (loader) loader.classList.remove('active');
      showState('error');
      setButtonLoading(submitBtn, false);
    }
  });
}

function hydrateConfirmation() {
  const box = qs('#confirmationSummary');
  if (!box) return;

  const sim = getSimulation();
  let app = null;
  try {
    app = JSON.parse(localStorage.getItem('rocCrFondosApplication') || 'null');
  } catch {
    app = null;
  }

  if (!sim && !app) {
    box.innerHTML = '<p>No se encontró un expediente reciente. Puede iniciar una nueva simulación.</p>';
    return;
  }

  const currency = app?.currency || sim?.currency || 'USD';
  const amount = app?.requested_amount || sim?.amount || 0;
  const payment = app?.estimated_payment || sim?.monthly_payment || 0;
  const type = app?.financing_type || sim?.financing_type || 'personal';

  box.innerHTML = `
    <div><span>Número de expediente</span><strong style="color:var(--gold);">${app?.referenceCode || 'Registrado'}</strong></div>
    <div><span>Solicitante</span><strong>${app ? `${app.first_name} ${app.last_name}` : '—'}</strong></div>
    <div><span>Correo registrado</span><strong>${app?.email || '—'}</strong></div>
    <div><span>Modalidad</span><strong>${CONFIG.types[type] || type}</strong></div>
    <div><span>Monto solicitado</span><strong>${formatMoney(amount, currency)}</strong></div>
    <div><span>Tasa anual fija</span><strong>2,00% (Campaña Fin de Año)</strong></div>
    <div style="border-bottom:0;"><span>Cuota mensual estimada</span><strong>${formatMoney(payment, currency)}</strong></div>
  `;
}

function setupContactForm() {
  const form = qs('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const statusBox = qs('#contact-status');
    const showState = state => {
      if (!statusBox) return;
      statusBox.querySelectorAll('[data-state]').forEach(el => {
        el.hidden = el.dataset.state !== state;
      });
    };

    showState('sending');
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Enviando consulta...');

    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      privacy_accepted: Boolean(formData.get('privacy_accepted'))
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Error al enviar consulta');
      }
      showState('success');
      form.reset();
    } catch (err) {
      console.error('Contact error:', err);
      showState('error');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupMenu();
  setupFaq();
  setupNavigationFeedback();
  setupCalculator();
  setupApplicationForm();
  hydrateConfirmation();
  setupContactForm();
});

