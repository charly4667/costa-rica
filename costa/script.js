const EMAILJS_CONFIG = {
  publicKey: "L6SG4a1DJKCm-53pz",
  serviceId: "service_dki3rmx",
  applicationTemplateId: "template_qvt2c2r",
  contactTemplateId: "template_7sln4re"
};

const CONFIG = {
  currency: 'CRC',
  currencySymbol: '₡',
  feesRate: 0.015,
  demoRates: { personal: 0.1275, business: 0.119, project: 0.135 },
  types: {
    personal: 'Financiamiento personal',
    business: 'Financiamiento para empresas',
    project: 'Financiamiento para proyectos'
  }
};

const money = new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', maximumFractionDigits: 0 });
const fmt = n => money.format(Number.isFinite(n) ? n : 0).replace('CRC', '₡');
const qs = s => document.querySelector(s);

function setupMenu() {
  const b = qs('.menu-toggle');
  const n = qs('.main-nav');
  if (!b || !n) return;
  b.addEventListener('click', () => {
    const open = n.classList.toggle('open');
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? '×' : '☰';
  });
  n.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      n.classList.remove('open');
      b.textContent = '☰';
      b.setAttribute('aria-expanded', 'false');
    })
  );
}

function monthlyPayment(principal, months, rate) {
  const r = rate / 12;
  if (!principal || !months) return 0;
  return r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
}

function getSimulation() {
  try {
    return JSON.parse(localStorage.getItem('rocvisionSimulation') || 'null');
  } catch {
    return null;
  }
}

function saveSimulation(data) {
  localStorage.setItem('rocvisionSimulation', JSON.stringify({ ...data, createdAt: Date.now() }));
}

function updateCalculator() {
  const amount = Number(qs('#amount')?.value || 0);
  const months = Number(qs('#months')?.value || 0);
  const type = qs('#financingType')?.value || 'personal';
  const rate = CONFIG.demoRates[type] || 0.1275;
  const payment = monthlyPayment(amount, months, rate);
  const total = payment * months;
  const interest = Math.max(0, total - amount);
  const fees = amount * CONFIG.feesRate;

  const set = (id, value) => {
    const el = qs(id);
    if (el) el.textContent = value;
  };

  set('#monthlyPayment', fmt(payment));
  set('#totalCost', fmt(total));
  set('#totalInterest', fmt(interest));
  set('#applicationFee', fmt(fees));
  set('#rateLabel', `${(rate * 100).toFixed(2).replace('.', ',')}% anual referencial`);

  const table = qs('#amortizationBody');
  if (table && amount > 0 && months > 0) {
    let balance = amount;
    let html = '';
    for (let i = 1; i <= Math.min(months, 60); i++) {
      const interestPart = (balance * rate) / 12;
      const principalPart = Math.min(balance, payment - interestPart);
      balance = Math.max(0, balance - principalPart);
      html += `<tr><td>${i}</td><td>${fmt(payment)}</td><td>${fmt(principalPart)}</td><td>${fmt(interestPart)}</td><td>${fmt(balance)}</td></tr>`;
    }
    table.innerHTML = html + (months > 60 ? '<tr><td colspan="5">Se muestran los primeros 60 meses.</td></tr>' : '');
  }
}

function setupCalculator() {
  const form = qs('#calculatorForm');
  if (!form) return;
  const urlType = new URLSearchParams(location.search).get('type');
  if (urlType && CONFIG.types[urlType]) qs('#financingType').value = urlType;
  form.querySelectorAll('input, select').forEach(el => el.addEventListener('input', updateCalculator));
  updateCalculator();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const amount = Number(qs('#amount').value);
    const months = Number(qs('#months').value);
    const type = qs('#financingType').value;

    if (amount < 5000000 || amount > 250000000 || months < 12 || months > 120) {
      if (qs('#calcError')) qs('#calcError').hidden = false;
      return;
    }
    if (qs('#calcError')) qs('#calcError').hidden = true;

    const rate = CONFIG.demoRates[type] || 0.1275;
    const payment = monthlyPayment(amount, months, rate);
    saveSimulation({
      amount,
      months,
      type,
      rate,
      payment,
      total: payment * months,
      interest: payment * months - amount,
      fees: amount * CONFIG.feesRate
    });
    location.href = 'formulaire.html';
  });
}

function hydrateApplication() {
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

  const labels = {
    amount: fmt(sim.amount),
    months: `${sim.months} meses`,
    type: CONFIG.types[sim.type] || sim.type,
    rate: `${(sim.rate * 100).toFixed(2).replace('.', ',')}% referencial`,
    payment: fmt(sim.payment),
    fees: fmt(sim.fees)
  };

  Object.entries(labels).forEach(([key, value]) => {
    const el = qs(`[data-sim="${key}"]`);
    if (el) el.textContent = value;
  });

  const hiddenMap = {
    sim_amount: fmt(sim.amount),
    sim_months: `${sim.months} meses`,
    sim_type: CONFIG.types[sim.type] || sim.type,
    sim_rate: `${(sim.rate * 100).toFixed(2).replace('.', ',')}%`,
    sim_payment: fmt(sim.payment),
    sim_fees: fmt(sim.fees)
  };

  Object.entries(hiddenMap).forEach(([k, v]) => {
    const el = qs('#' + k);
    if (el) el.value = v;
  });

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

    const data = Object.fromEntries(new FormData(form).entries());

    // Map all fields for template compatibility
    data.region = data.province || '';
    data.city = data.province || '';
    data.profession = data.occupation || '';
    data.employer = data.occupation || '';
    data.project_type = data.sim_type || data.purpose || '';
    data.monthly_income = data.income ? fmt(Number(data.income)) : '';
    data.monthly_expenses = data.monthly_expenses || '—';
    data.financing_type = data.sim_type || '';
    data.requested_amount = data.sim_amount || fmt(sim.amount);
    data.duration_months = data.sim_months || `${sim.months} meses`;
    data.annual_rate = data.sim_rate || `${(sim.rate * 100).toFixed(2)}%`;
    data.estimated_payment = data.sim_payment || fmt(sim.payment);
    data.estimated_total = fmt(sim.total || 0);
    data.application_fee = data.sim_fees || fmt(sim.fees);
    data.privacy_accepted = data.privacy ? 'yes' : 'no';
    data.terms_accepted = data.terms ? 'yes' : 'no';
    data.terms_version = '2026-10-21';
    data.submitted_at = new Date().toLocaleString('es-CR');
    data.reply_to = data.email || '';

    try {
      if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_')) {
        await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.applicationTemplateId, data);
      }
      localStorage.setItem('rocvisionApplication', JSON.stringify({ ...data, simulation: sim, submittedAt: new Date().toISOString() }));
      showState('success');
      setTimeout(() => {
        location.href = 'confirmation.html';
      }, 900);
    } catch (error) {
      console.error('EmailJS send error:', error);
      showState('error');
    }
  });
}

function hydrateConfirmation() {
  const box = qs('#confirmationSummary');
  if (!box) return;
  const sim = getSimulation();
  const app = (() => {
    try {
      return JSON.parse(localStorage.getItem('rocvisionApplication') || 'null');
    } catch {
      return null;
    }
  })();

  if (!sim) {
    box.innerHTML = '<p>No encontramos una simulación reciente. Puedes iniciar una nueva desde el simulador.</p>';
    return;
  }

  box.innerHTML = `
    <div><span>Tipo de financiamiento</span><strong>${CONFIG.types[sim.type] || sim.type}</strong></div>
    <div><span>Monto solicitado</span><strong>${fmt(sim.amount)}</strong></div>
    <div><span>Cuota mensual estimada</span><strong>${fmt(sim.payment)}</strong></div>
    ${
      app?.first_name
        ? `<p class="summary-name" style="margin-top:16px;color:var(--gold);font-weight:600;">Gracias, ${app.first_name}. Tu solicitud fue transmitida con éxito. Un asesor de Roc Visioncom se comunicará contigo a la brevedad.</p>`
        : ''
    }
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith('YOUR_')) {
    emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  }
  setupMenu();
  setupCalculator();
  hydrateApplication();
  hydrateConfirmation();
});
