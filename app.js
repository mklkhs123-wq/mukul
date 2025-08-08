// Smart Finance App – Final Fixed Version

document.addEventListener("DOMContentLoaded", function () {

  // -------- Navigation --------
  const buttons = document.querySelectorAll('.sidebar nav button[data-target]');
  const panels = document.querySelectorAll('.panel');

  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const t = b.dataset.target;
    panels.forEach(p => p.id === t ? p.classList.remove('hidden') : p.classList.add('hidden'));
    document.getElementById('content').scrollTop = 0;
  }));

  // -------- EMI Calculator --------
  document.getElementById('emiForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const p = parseFloat(document.getElementById('emi-principal').value);
    const r = parseFloat(document.getElementById('emi-rate').value) / 12 / 100;
    const n = parseFloat(document.getElementById('emi-tenure').value);
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    document.getElementById('emiResult').innerText = isFinite(emi) ? `₹ ${emi.toFixed(2)}` : 'Invalid input';
  });
  document.getElementById('emiReset').addEventListener('click', () => {
    document.getElementById('emiForm').reset();
    document.getElementById('emiResult').innerText = '';
  });

  // -------- FD Calculator --------
  document.getElementById('fdForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const p = parseFloat(document.getElementById('fd-principal').value);
    const r = parseFloat(document.getElementById('fd-rate').value) / 100;
    const t = parseFloat(document.getElementById('fd-years').value);
    const n = parseInt(document.getElementById('fd-comp').value);
    const maturity = p * Math.pow(1 + r / n, n * t);
    document.getElementById('fdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
  });
  document.getElementById('fdReset').addEventListener('click', () => {
    document.getElementById('fdForm').reset();
    document.getElementById('fdResult').innerText = '';
  });

  // -------- SIP Calculator --------
  document.getElementById('sipForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const monthly = parseFloat(document.getElementById('sip-amt').value);
    const rate = parseFloat(document.getElementById('sip-rate').value) / 100 / 12;
    const years = parseFloat(document.getElementById('sip-years').value);
    const months = years * 12;
    const total = monthly * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate);
    document.getElementById('sipResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
  });
  document.getElementById('sipReset').addEventListener('click', () => {
    document.getElementById('sipForm').reset();
    document.getElementById('sipResult').innerText = '';
  });

  // -------- RD Calculator --------
  document.getElementById('rdForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const monthly = parseFloat(document.getElementById('rd-amt').value);
    const rate = parseFloat(document.getElementById('rd-rate').value) / 100 / 4;
    const months = parseFloat(document.getElementById('rd-months').value);
    const quarters = months / 3;
    const maturity = monthly * ((Math.pow(1 + rate, quarters) - 1) / (1 - Math.pow(1 + rate, -quarters)));
    document.getElementById('rdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
  });
  document.getElementById('rdReset').addEventListener('click', () => {
    document.getElementById('rdForm').reset();
    document.getElementById('rdResult').innerText = '';
  });

  // -------- PPF Calculator --------
  document.getElementById('ppfForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const yearly = parseFloat(document.getElementById('ppf-amt').value);
    const rate = parseFloat(document.getElementById('ppf-rate').value) / 100;
    const years = parseFloat(document.getElementById('ppf-years').value);
    let total = 0;
    for (let i = 0; i < years; i++) {
      total = (total + yearly) * (1 + rate);
    }
    document.getElementById('ppfResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
  });
  document.getElementById('ppfReset').addEventListener('click', () => {
    document.getElementById('ppfForm').reset();
    document.getElementById('ppfResult').innerText = '';
  });

  // -------- Currency Converter --------
  const curFrom = document.getElementById('curFrom');
  const curTo = document.getElementById('curTo');
  fetch('https://api.exchangerate.host/latest')
    .then(res => res.json())
    .then(data => {
      const currencies = Object.keys(data.rates);
      currencies.forEach(c => {
        curFrom.innerHTML += `<option value="${c}">${c}</option>`;
        curTo.innerHTML += `<option value="${c}">${c}</option>`;
      });
      curFrom.value = 'INR';
      curTo.value = 'USD';
    });

  document.getElementById('convertBtn').addEventListener('click', function (e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('curAmount').value);
    const from = curFrom.value;
    const to = curTo.value;
    fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`)
      .then(res => res.json())
      .then(data => {
        document.getElementById('curResult').innerText = `${to} ${data.result.toFixed(2)}`;
      });
  });

  // -------- Privacy Policy Modal --------
  const privacyModal = document.getElementById('privacyModal');
  const privacyBtn = document.getElementById('privacyBtn');
  const closePrivacy = document.getElementById('closePrivacy');

  if (privacyModal && privacyBtn && closePrivacy) {
    privacyModal.classList.add("hidden");

    privacyBtn.addEventListener('click', function () {
      privacyModal.classList.remove("hidden");
    });

    closePrivacy.addEventListener('click', function () {
      privacyModal.classList.add("hidden");
    });
  }

});