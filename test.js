const assert = require("node:assert/strict");
const { calculateFomoSpotFee } = require("./src/fomoSpotFee");

let checks = 0;

function checkFee(label, notional, route, withoutCode, withNuker) {
  assert.equal(calculateFomoSpotFee(notional, route, false), withoutCode, `${label}: without a code`);
  assert.equal(calculateFomoSpotFee(notional, route, true), withNuker, `${label}: with nuker`);
  checks += 2;
}

function checkRangeError(label, notional, route) {
  for (const hasReferral of [false, true]) {
    assert.throws(() => calculateFomoSpotFee(notional, route, hasReferral), RangeError, label);
    checks += 1;
  }
}

// The 10-row boundary verification table (fee specification, section 5).
checkFee("case 1", 4.99, "solana-lowest", 0.1, 0.1);
checkFee("case 2", 5, "solana-lowest", 0.1, 0.1);
checkFee("case 3", 5, "solana-other", 0.95, 0.95);
checkFee("case 4", 47.49, "solana-lowest", 0.9498, 0.9498);
checkFee("case 5", 47.5, "solana-lowest", 0.95, 0.95);
checkFee("case 6", 189.99, "solana-lowest", 0.95, 0.95);
checkFee("case 7", 190, "solana-lowest", 0.95, 0.855);
checkFee("case 8", 190, "solana-other", 0.95, 0.95);
checkFee("case 9", 211.12, "solana-lowest", 1.0556, 0.95004);
checkFee("case 10", 211.12, "solana-other", 1.0556, 0.95004);

// Partial-discount band and non-Solana route.
checkFee("200 other route", 200, "solana-other", 1.0, 0.95);
checkFee("100 non-solana", 100, "non-solana", 0.5, 0.45);

// Invalid input.
checkRangeError("zero", 0, "solana-lowest");
checkRangeError("negative", -1, "solana-lowest");
checkRangeError("NaN", NaN, "solana-lowest");
checkRangeError("Infinity", Infinity, "solana-lowest");
checkRangeError("unknown route", 100, "unknown");

console.log(`All ${checks} checks passed`);
