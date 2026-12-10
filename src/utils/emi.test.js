// Run with:  npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateEmi } from "./emi.js";

const close = (a, b, tol = 0.01) => Math.abs(a - b) <= tol;

test("10 lakh @ 10% for 5 years", () => {
  const { emi, totalInterest } = calculateEmi(1000000, 10, 60);
  assert.ok(close(emi, 21247.04, 0.05));
  assert.ok(close(totalInterest, 274822.4, 5));
});

test("zero interest splits principal equally", () => {
  const { emi, totalInterest } = calculateEmi(120000, 0, 12);
  assert.equal(emi, 10000);
  assert.equal(totalInterest, 0);
});

test("total payment = emi * months", () => {
  const { emi, totalPayment } = calculateEmi(500000, 8.5, 36);
  assert.ok(close(totalPayment, emi * 36, 0.001));
});
