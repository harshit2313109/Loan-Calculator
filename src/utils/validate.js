// Validation rules in one place so they are easy to change.
export const LIMITS = {
  amount: { min: 1000, max: 100000000 }, // 1k to 10 crore
  rate: { min: 0, max: 40 },             // % per year
  tenureMonths: { min: 1, max: 360 },    // up to 30 years
};

// Values come from <input>, so they are strings.
// Returns an error message, or "" if the value is fine.
export function validateAmount(value) {
  if (value === "") return "Enter the loan amount.";
  const n = Number(value);
  if (Number.isNaN(n)) return "Amount must be a number.";
  if (n < LIMITS.amount.min) return "Amount must be at least 1,000.";
  if (n > LIMITS.amount.max) return "Amount can't be more than 10,00,00,000.";
  return "";
}

export function validateRate(value) {
  if (value === "") return "Enter the interest rate.";
  const n = Number(value);
  if (Number.isNaN(n)) return "Rate must be a number.";
  if (n < LIMITS.rate.min) return "Rate can't be negative.";
  if (n > LIMITS.rate.max) return "Rate can't be more than 40%.";
  return "";
}

export function validateTenure(value, unit) {
  if (value === "") return "Enter the tenure.";
  const n = Number(value);
  if (Number.isNaN(n)) return "Tenure must be a number.";
  if (!Number.isInteger(n)) return "Tenure must be a whole number.";
  const months = unit === "years" ? n * 12 : n;
  if (months < LIMITS.tenureMonths.min) return "Tenure must be at least 1 month.";
  if (months > LIMITS.tenureMonths.max) return "Tenure can't be more than 30 years.";
  return "";
}
