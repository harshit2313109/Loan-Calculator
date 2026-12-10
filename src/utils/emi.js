// Core EMI maths. Kept separate from React so it is easy to test.
//
// Formula:  EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
//   P = principal (loan amount)
//   r = monthly interest rate  (annual rate / 12 / 100)
//   n = number of monthly installments

export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;

  // Edge case: 0% interest would give 0/0 in the formula,
  // so we just split the principal equally.
  if (r === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }

  const growth = Math.pow(1 + r, months);
  const emi = (principal * r * growth) / (growth - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalPayment, totalInterest };
}

// Month-by-month breakdown (used for the schedule table)
export function buildSchedule(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const { emi } = calculateEmi(principal, annualRate, months);
  const rows = [];
  let balance = principal;

  for (let m = 1; m <= months; m++) {
    const interest = balance * r;
    const principalPaid = emi - interest;
    balance = Math.max(balance - principalPaid, 0);
    rows.push({ month: m, interest, principalPaid, balance });
  }
  return rows;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatMoney(value) {
  return inr.format(value);
}
