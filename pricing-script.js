const billingToggle = document.getElementById('billingToggle');
const monthlyLabel = document.getElementById('monthlyLabel');
const yearlyLabel = document.getElementById('yearlyLabel');
const priceAmounts = document.querySelectorAll('.amount');
const billingNotes = document.querySelectorAll('.billing-note');

function updateBilling(isYearly) {
  billingToggle.setAttribute('aria-checked', String(isYearly));
  billingToggle.setAttribute('aria-label', isYearly ? 'Switch to monthly billing' : 'Switch to yearly billing');
  monthlyLabel.classList.toggle('selected', !isYearly);
  yearlyLabel.classList.toggle('selected', isYearly);

  priceAmounts.forEach((price) => {
    price.textContent = isYearly ? price.dataset.yearly : price.dataset.monthly;
  });

  billingNotes.forEach((note) => {
    note.textContent = isYearly ? 'Billed yearly · Save 20%' : 'Billed monthly';
  });
}

billingToggle.addEventListener('click', () => {
  const isYearly = billingToggle.getAttribute('aria-checked') !== 'true';
  updateBilling(isYearly);
});
