import { useMemo, useState } from "react";
import { calculateEmi, buildSchedule, formatMoney } from "../utils/emi.js";
import {
  validateAmount,
  validateRate,
  validateTenure,
} from "../utils/validate.js";

function EmiCalculator() {
  // input values are kept as strings so the user can type freely
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("9.5");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years"); // "years" | "months"
  const [showSchedule, setShowSchedule] = useState(false);

  // errors are computed from the current values on every render
  const errors = {
    amount: validateAmount(amount),
    rate: validateRate(rate),
    tenure: validateTenure(tenure, unit),
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const months = unit === "years" ? Number(tenure) * 12 : Number(tenure);

  // only recompute when the inputs change (and only if they're valid)
  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateEmi(Number(amount), Number(rate), months);
  }, [amount, rate, months, hasErrors]);

  const schedule = useMemo(() => {
    if (hasErrors || !showSchedule) return [];
    return buildSchedule(Number(amount), Number(rate), months);
  }, [amount, rate, months, hasErrors, showSchedule]);

  // share of total payment that goes to interest (for the bar)
  const interestPct = result
    ? Math.round((result.totalInterest / result.totalPayment) * 100)
    : 0;

  function handleReset() {
    setAmount("1000000");
    setRate("9.5");
    setTenure("5");
    setUnit("years");
    setShowSchedule(false);
  }

  return (
    <section className="calc" aria-labelledby="calc-title">
      <h1 id="calc-title">Loan EMI calculator</h1>
      <p className="sub">
        Work out your monthly installment before you sign for a loan.
      </p>

      <div className="grid">
        {/* ---------- inputs ---------- */}
        <div className="panel">
          <Field
            id="amount"
            label="Loan amount (₹)"
            value={amount}
            onChange={setAmount}
            error={errors.amount}
            inputMode="decimal"
          />

          <Field
            id="rate"
            label="Interest rate (% per year)"
            value={rate}
            onChange={setRate}
            error={errors.rate}
            inputMode="decimal"
          />

          <Field
            id="tenure"
            label="Tenure"
            value={tenure}
            onChange={setTenure}
            error={errors.tenure}
            inputMode="numeric"
          >
            <div className="toggle" role="group" aria-label="Tenure unit">
              {["years", "months"].map((u) => (
                <button
                  key={u}
                  type="button"
                  className={unit === u ? "on" : ""}
                  aria-pressed={unit === u}
                  onClick={() => setUnit(u)}
                >
                  {u}
                </button>
              ))}
            </div>
          </Field>

          <button type="button" className="ghost" onClick={handleReset}>
            Reset
          </button>
        </div>

        {/* ---------- output ---------- */}
        <div className="panel result" aria-live="polite">
          {result ? (
            <>
              <p className="label">Monthly EMI</p>
              <p className="big">{formatMoney(result.emi)}</p>

              <dl>
                <div>
                  <dt>Total interest</dt>
                  <dd>{formatMoney(result.totalInterest)}</dd>
                </div>
                <div>
                  <dt>Total payment</dt>
                  <dd>{formatMoney(result.totalPayment)}</dd>
                </div>
                <div>
                  <dt>Number of EMIs</dt>
                  <dd>{months}</dd>
                </div>
              </dl>

              <div
                className="bar"
                role="img"
                aria-label={`${100 - interestPct}% principal, ${interestPct}% interest`}
              >
                <span className="principal" style={{ width: `${100 - interestPct}%` }} />
                <span className="interest" style={{ width: `${interestPct}%` }} />
              </div>
              <p className="legend">
                <span className="dot principal" /> Principal {100 - interestPct}%
                <span className="dot interest" /> Interest {interestPct}%
              </p>
            </>
          ) : (
            <p className="empty">
              Fix the highlighted fields to see your EMI.
            </p>
          )}
        </div>
      </div>

      {/* ---------- schedule (optional) ---------- */}
      {result && (
        <div className="schedule-wrap">
          <button
            type="button"
            className="ghost"
            onClick={() => setShowSchedule((s) => !s)}
          >
            {showSchedule ? "Hide" : "Show"} repayment schedule
          </button>

          {showSchedule && (
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>{formatMoney(row.principalPaid)}</td>
                      <td>{formatMoney(row.interest)}</td>
                      <td>{formatMoney(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// small reusable input so I don't repeat the label/error markup 3 times
function Field({ id, label, value, onChange, error, inputMode, children }) {
  // don't shout at the user before they've touched the field
  const [touched, setTouched] = useState(false);
  const showError = touched && error;

  return (
    <div className={`field ${showError ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="row">
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          value={value}
          onChange={(e) => onChange(e.target.value.trim())}
          onBlur={() => setTouched(true)}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? `${id}-err` : undefined}
        />
        {children}
      </div>
      {showError && (
        <p className="err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default EmiCalculator;
