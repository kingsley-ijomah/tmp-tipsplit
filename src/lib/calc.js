export function calculateTip(bill, tipPercent) {
  return (bill * tipPercent) / 100;
}

export function calculateTotal(bill, tipPercent) {
  return bill + calculateTip(bill, tipPercent);
}

export function splitPerPerson(total, people) {
  return Math.floor((total / people) * 100) / 100;
}

export function formatMoney(amount) {
  return '$' + amount.toFixed(2);
}
