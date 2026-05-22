const currencyToCountry = {
  USD: 'us', EUR: 'eu', GBP: 'gb', INR: 'in', JPY: 'jp', CAD: 'ca',
  AUD: 'au', CHF: 'ch', CNY: 'cn', SEK: 'se', NZD: 'nz', BRL: 'br',
  RUB: 'ru', ZAR: 'za', SGD: 'sg', HKD: 'hk', KRW: 'kr', MXN: 'mx',
  TRY: 'tr', AED: 'ae', ARS: 'ar', PLN: 'pl', THB: 'th', MYR: 'my'
};

const currencyNames = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', INR: 'Indian Rupee', 
  JPY: 'Japanese Yen', CAD: 'Canadian Dollar', AUD: 'Australian Dollar', 
  CHF: 'Swiss Franc', CNY: 'Chinese Yuan', SEK: 'Swedish Krona', 
  NZD: 'New Zealand Dollar', BRL: 'Brazilian Real', RUB: 'Russian Ruble',
  ZAR: 'South African Rand', SGD: 'Singapore Dollar', HKD: 'Hong Kong Dollar',
  KRW: 'South Korean Won', MXN: 'Mexican Peso', TRY: 'Turkish Lira', 
  AED: 'UAE Dirham', ARS: 'Argentine Peso', PLN: 'Polish Zloty', 
  THB: 'Thai Baht', MYR: 'Malaysian Ringgit'
};

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "1234") {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("converterSection").style.display = "block";
  } else {
    document.getElementById("loginError").textContent = "Invalid credentials!";
  }
}

function updateFlagAndLabel(selectId, flagId) {
  const code = document.getElementById(selectId).value;
  const country = currencyToCountry[code.toUpperCase()] || 'un';
  document.getElementById(flagId).src = `https://flagcdn.com/w40/${country}.png`;
}

window.onload = () => {
  fetch("https://open.er-api.com/v6/latest/USD")
    .then(res => res.json())
    .then(data => {
      const codes = Object.keys(data.rates).sort();
      const fromSelect = document.getElementById("fromCurrency");
      const toSelect = document.getElementById("toCurrency");

      codes.forEach(code => {
        const name = currencyNames[code] || code;
        const opt1 = document.createElement("option");
        opt1.value = code;
        opt1.text = `${code} - ${name}`;
        const opt2 = opt1.cloneNode(true);
        fromSelect.add(opt1);
        toSelect.add(opt2);
      });

      fromSelect.value = "USD";
      toSelect.value = "EUR";
      updateFlagAndLabel("fromCurrency", "fromFlag");
      updateFlagAndLabel("toCurrency", "toFlag");
    });
};

function convert() {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  if (!amount || isNaN(amount)) {
    document.getElementById("result").textContent = "Enter a valid amount.";
    return;
  }

  fetch(`https://open.er-api.com/v6/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const result = (amount * rate).toFixed(2);
      document.getElementById("result").textContent = `${amount} ${from} = ${result} ${to}`;
    })
    .catch(() => {
      document.getElementById("result").textContent = "Error fetching exchange rate.";
    });
}

