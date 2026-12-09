const EMAILJS_CONFIG = {
  publicKey: "L6SG4a1DJKCm-53pz",
  serviceId: "service_dki3rmx",
  applicationTemplateId: "template_qvt2c2r",
  contactTemplateId: "template_7sln4re"
};

const rates = { personal: 3, business: 3.5, project: 4 };

const money = value =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value) || 0);

const money2 = value =>
  new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(Number(value) || 0);

const fee = value => (Number(value) || 0) * 0.015;

const loan = (amount, rate, months) => {
  const p = Number(amount) || 0;
  const n = Number(months) || 1;
  const r = rate / 100 / 12;
  const payment = r ? (p * r) / (1 - Math.pow(1 + r, -n)) : p / n;
  return { payment, total: payment * n, interest: payment * n - p };
};

const formStatus = (form, kind, state) => {
  const box = form.querySelector('.status');
  if (!box) return;
  box.className = `status ${state}`;
  box.querySelectorAll('[data-state]').forEach(el => {
    el.hidden = el.dataset.state !== state;
  });
};

function menu() {
  const b = document.querySelector('.menu');
  const n = document.querySelector('.nav-links');
  if (!b || !n) return;
  b.addEventListener('click', () => n.classList.toggle('open'));
  n.querySelectorAll('a').forEach(a => a.addEventListener('click', () => n.classList.remove('open')));
}

function simulator() {
  const amount = document.querySelector('#loan-amount');
  const months = document.querySelector('#loan-months');
  const type = document.querySelector('#loan-type');
  const body = document.querySelector('#amortization-body');
  if (!amount || !months || !type || !body) return;

  const monthly = document.querySelector('#monthly-result');
  const total = document.querySelector('#total-result');
  const interest = document.querySelector('#interest-result');
  const feeResult = document.querySelector('#fee-result');
  const rate = document.querySelector('#rate-output');

  const update = () => {
    const valid = amount.checkValidity() && months.checkValidity();
    if (!valid) return;
    const r = rates[type.value] || 3;
    const x = loan(amount.value, r, months.value);

    if (monthly) monthly.textContent = money(x.payment);
    if (total) total.textContent = money(x.total);
    if (interest) interest.textContent = money(x.interest);
    if (feeResult) feeResult.textContent = money2(fee(amount.value));
    if (rate) rate.textContent = `${r.toFixed(2).replace('.', ',')} %`;

    let balance = Number(amount.value);
    body.replaceChildren();
    for (let i = 1; i <= Number(months.value); i++) {
      const interestPart = (balance * r) / 100 / 12;
      const capital = i === Number(months.value) ? balance : Math.min(balance, x.payment - interestPart);
      balance = Math.max(0, balance - capital);
      const row = document.createElement('tr');
      [i, money(x.payment), money(interestPart), money(capital), money(balance)].forEach(v => {
        const cell = document.createElement('td');
        cell.textContent = v;
        row.append(cell);
      });
      body.append(row);
    }
  };

  [amount, months, type].forEach(el => el.addEventListener('input', update));

  document.querySelector('#continue-request')?.addEventListener('click', () => {
    if (!amount.checkValidity() || !months.checkValidity()) {
      amount.reportValidity();
      months.reportValidity();
      return;
    }
    const r = rates[type.value] || 3;
    const x = loan(amount.value, r, months.value);
    localStorage.setItem(
      'cr-simulation',
      JSON.stringify({
        financing_type: type.options[type.selectedIndex]?.text || type.value,
        financing_type_code: type.value,
        financing_type_label: type.options[type.selectedIndex]?.text || type.value,
        requested_amount: amount.value,
        duration_months: months.value,
        annual_rate: `${r.toFixed(2)} %`,
        estimated_payment: money(x.payment),
        estimated_total: money(x.total),
        application_fee: money2(fee(amount.value)),
        simulated_at: Date.now()
      })
    );
    location.href = 'formulario.html';
  });

  update();
}

function application() {
  const form = document.querySelector('#application-form');
  if (!form) return;
  const saved = JSON.parse(localStorage.getItem('cr-simulation') || 'null');
  if (!saved) {
    location.href = 'simulateur.html';
    return;
  }

  const mapping = {
    financing_type: saved.financing_type_label || saved.financing_type || '',
    requested_amount: saved.requested_amount ? money(saved.requested_amount) : '',
    duration_months: saved.duration_months ? `${saved.duration_months} meses` : '',
    annual_rate: saved.annual_rate || '',
    estimated_payment: saved.estimated_payment || '',
    estimated_total: saved.estimated_total || '',
    application_fee: saved.application_fee || ''
  };

  Object.entries(mapping).forEach(([name, val]) => {
    const el = form.elements[name];
    if (el) el.value = val;
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    formStatus(form, 'application', 'sending');
    const data = Object.fromEntries(new FormData(form).entries());
    data.submitted_at = new Date().toLocaleString('es-CR');
    data.reply_to = data.email || '';

    try {
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.applicationTemplateId, data);
      localStorage.setItem('cr-result', JSON.stringify(saved));
      localStorage.removeItem('cr-simulation');
      formStatus(form, 'application', 'success');
      setTimeout(() => (location.href = 'confirmation.html'), 900);
    } catch (error) {
      console.error(error);
      formStatus(form, 'application', 'error');
    }
  });
}

function contact() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    formStatus(form, 'contact', 'sending');
    const data = Object.fromEntries(new FormData(form).entries());
    data.submitted_at = new Date().toLocaleString('es-CR');
    data.reply_to = data.contact_email || '';
    try {
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, data);
      formStatus(form, 'contact', 'success');
      form.reset();
    } catch (error) {
      console.error(error);
      formStatus(form, 'contact', 'error');
    }
  });
}

function confirmation() {
  const box = document.querySelector('#confirmation-summary');
  if (!box) return;
  const saved = JSON.parse(localStorage.getItem('cr-result') || 'null');
  if (!saved) return;
  const typeEl = document.querySelector('#confirmation-type');
  const amountEl = document.querySelector('#confirmation-amount');
  const paymentEl = document.querySelector('#confirmation-payment');

  if (typeEl) typeEl.textContent = saved.financing_type_label || saved.financing_type || '—';
  if (amountEl) amountEl.textContent = saved.requested_amount ? money(saved.requested_amount) : '—';
  if (paymentEl) paymentEl.textContent = saved.estimated_payment || '—';
  box.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.emailjs) emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  menu();
  simulator();
  application();
  contact();
  confirmation();
});