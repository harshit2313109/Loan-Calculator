# Loan EMI Calculator

A small loan EMI calculator built with **React + Vite**. Enter the loan amount,
interest rate and tenure and it shows the monthly EMI, total interest and total
payment. There is also an optional month-by-month repayment schedule.

## Features

- Inputs for amount, annual interest rate and tenure (years or months)
- Validation with clear error messages (shown after you leave a field)
- Monthly EMI, total interest, total payment, principal vs interest bar
- Repayment schedule table
- Handles 0% interest
- Responsive, keyboard friendly, no extra UI libraries

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm test         # unit tests for the EMI formula
npm run build    # production build in /dist
```

Needs Node 18+.

## The formula

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

- `P` = loan amount
- `r` = monthly rate = annual rate / 12 / 100
- `n` = number of months

Total payment = EMI × n, total interest = total payment − P.

## Validation rules

| Field  | Rule                               |
| ------ | ---------------------------------- |
| Amount | number, 1,000 to 10,00,00,000      |
| Rate   | number, 0 to 40 (% per year)       |
| Tenure | whole number, 1 month to 30 years  |

## Folder structure

```
src/
  components/EmiCalculator.jsx   UI + state
  utils/emi.js                   EMI maths + schedule + currency format
  utils/emi.test.js              tests
  utils/validate.js              validation rules
  App.jsx, main.jsx, styles.css
```

## Possible improvements

- Sliders linked to the inputs
- Prepayment option
- Export schedule to CSV
- Package as a custom element (`<emi-calculator>`) for non-React sites
