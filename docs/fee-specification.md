---
description: "Fomo trading fees for 2027: Solana spot tiers, the 190 and 211.12 USDC thresholds, perpetuals fees, and a JavaScript fee function, using code nuker."
---

# Fomo Trading Fees 2027: Spot & Perpetual Specification (nuker)

Code `nuker` ([https://fomotrader.app/go/github](https://fomotrader.app/go/github)) changes the standard spot rate from `0.50%` to `0.45%`. No end date is published for the discount.

## 1. Scope and definitions

| Term | Meaning |
| --- | --- |
| Notional | Spot order size in USDC |
| Standard rate | `0.50%` of notional |
| Discounted rate | `0.45%` of notional, with a referral code recorded |
| Floor | Minimum fee charged regardless of the percentage result |
| Lowest-fee route | Solana route priced by the fixed tier schedule in section 2 |
| Other route | Solana route priced by percentage with a floor, as in section 3 |

Network gas is outside this specification. See the [10-chain gas matrix](chains-and-gas.md).

## 2. Solana lowest-fee route

| Order size (USDC) | Fee without a code | Fee with `nuker` |
| --- | --- | --- |
| Below `5` | `0.10` USDC | `0.10` USDC |
| `5` to below `47.50` | `2%` | `2%` |
| `47.50` to below `190` | `0.95` USDC | `0.95` USDC |
| `190` and above | `0.50%` | `0.45%` |

The discount takes effect on this route at `190` USDC.

## 3. Other Solana routes

The fee is the greater of `0.95` USDC and the percentage fee.

| Order size (USDC) | Effect of `nuker` |
| --- | --- |
| `190` or less | None. Both cases pay the `0.95` USDC floor. |
| Above `190`, below `211.12` | Partial. The discounted result is held at the floor. |
| `211.12` and above | Full `10%` reduction, because `211.12 * 0.0045 = 0.95004`. |

Example of the partial band: a `200` USDC order costs `1.00` USDC without a code and `0.95` USDC with `nuker`.

## 4. Fees outside the discount

- **Select majors** billed at `0.05%` are unchanged by any referral code.
- **Hyperliquid perpetuals:** perpetuals through Hyperliquid are available outside the US. The perpetuals fee is Fomo's fee of up to `0.05%` of position size plus Hyperliquid's fee. The referral discount applies to spot fees only.
- **Network gas** is not a Fomo spot fee and is never discounted.

## 5. Boundary verification table

All values are in USDC.

| Case | Order size | Route | Fee without a code | Fee with `nuker` |
| --- | --- | --- | --- | --- |
| 1 | `4.99` | Lowest-fee | `0.10` | `0.10` |
| 2 | `5` | Lowest-fee | `0.10` | `0.10` |
| 3 | `5` | Other | `0.95` | `0.95` |
| 4 | `47.49` | Lowest-fee | `0.9498` | `0.9498` |
| 5 | `47.50` | Lowest-fee | `0.95` | `0.95` |
| 6 | `189.99` | Lowest-fee | `0.95` | `0.95` |
| 7 | `190` | Lowest-fee | `0.95` | `0.855` |
| 8 | `190` | Other | `0.95` | `0.95` |
| 9 | `211.12` | Lowest-fee | `1.0556` | `0.95004` |
| 10 | `211.12` | Other | `1.0556` | `0.95004` |

## 6. JavaScript reference function

| Argument | Type | Accepted values |
| --- | --- | --- |
| `notionalUsdc` | number | Greater than zero |
| `route` | string | `"solana-lowest"`, `"solana-other"`, `"non-solana"` |
| `hasReferral` | boolean | `true` when a referral code is recorded |

The return value is the Fomo spot fee in USDC, rounded to six decimal places. The function does not model the `0.05%` select majors, perpetuals or network gas. The `"non-solana"` route applies the standard or discounted percentage.

```javascript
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

console.assert(calculateFomoSpotFee(190, "solana-lowest", true) === 0.855);
console.assert(calculateFomoSpotFee(190, "solana-other", true) === 0.95);
console.assert(Math.abs(calculateFomoSpotFee(211.12, "solana-other", true) - 0.95004) < 1e-9);
console.assert(calculateFomoSpotFee(100, "non-solana", true) === 0.45);
```

The snippet is intended to be run with node. A failed `console.assert` prints an "Assertion failed" message; silence means all four checks passed.

## Source

- [Trading fees on Fomo](https://help.fomo.family/en/articles/14436214-trading-fees-on-fomo)
- [How referral codes and fee discounts work](https://help.fomo.family/en/articles/15171268-how-referral-codes-and-fee-discounts-work)
