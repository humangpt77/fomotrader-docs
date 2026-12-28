function calculateFomoSpotFee(notionalUsdc, route, hasReferral) {
  if (!Number.isFinite(notionalUsdc) || notionalUsdc <= 0) {
    throw new RangeError("notionalUsdc must be a positive number");
  }

  const rate = hasReferral ? 0.0045 : 0.005;
  const percentageFee = notionalUsdc * rate;
  let fee;

  if (route === "solana-lowest") {
    if (notionalUsdc < 5) {
      fee = 0.1;
    } else if (notionalUsdc < 47.5) {
      fee = notionalUsdc * 0.02;
    } else if (notionalUsdc < 190) {
      fee = 0.95;
    } else {
      fee = percentageFee;
    }
  } else if (route === "solana-other") {
    fee = Math.max(0.95, percentageFee);
  } else if (route === "non-solana") {
    fee = percentageFee;
  } else {
    throw new RangeError("Unknown route: " + route);
  }

  return Math.round(fee * 1e6) / 1e6;
}

module.exports = { calculateFomoSpotFee };
