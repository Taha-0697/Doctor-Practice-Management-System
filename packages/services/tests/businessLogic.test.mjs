import test from "node:test";
import assert from "node:assert/strict";
import { calculateSplit } from "../src/appointment/calculateSplit.ts";
import { maskNic } from "../src/patient/maskNic.ts";
import { checkAllergies } from "../src/pharma/checkAllergies.ts";
import { computeEarningsTotals } from "../src/finance/computeEarningsTotals.ts";

test("calculateSplit computes percentage and fixed splits", () => {
  const pct = calculateSplit({ fee: 150000, splitType: "percentage", splitValue: 30 });
  assert.deepEqual(pct, { fee: 150000, hospitalShare: 45000, doctorShare: 105000 });
  const fix = calculateSplit({ fee: 150000, splitType: "fixed", splitValue: 40000, discountAmount: 10000 });
  assert.deepEqual(fix, { fee: 140000, hospitalShare: 40000, doctorShare: 100000 });
});

test("maskNic masks all but last 4 characters", () => {
  assert.equal(maskNic("42101-1234567-9"), "***********67-9");
});

test("checkAllergies detects matching formula or brand", () => {
  const conflicts = checkAllergies("Penicillin, Ibuprofen", [
    { brandName: "Panadol", genericName: "Paracetamol", formula: "Acetaminophen" },
    { brandName: "Brufen", genericName: "Ibuprofen", formula: "Ibuprofen" },
  ]);
  assert.equal(conflicts.length, 1);
  assert.equal(conflicts[0].brandName, "Brufen");
});

test("computeEarningsTotals calculates net income from snapshots", () => {
  const res = computeEarningsTotals(
    [
      { fee: 150000, hospitalShare: 45000, doctorShare: 105000, isExtra: false, currency: "PKR" },
      { fee: 150000, hospitalShare: 45000, doctorShare: 105000, isExtra: true, currency: "PKR" },
    ],
    30000
  );
  assert.equal(res.gross, 300000);
  assert.equal(res.hospitalTotal, 90000);
  assert.equal(res.doctorShare, 210000);
  assert.equal(res.netIncome, 180000);
  assert.equal(res.extraCount, 1);
});

