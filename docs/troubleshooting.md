---
description: "Runbook for Fomo fee and referrer-lock problems with code nuker: small Solana orders, accounts that already traded, perpetuals, gas and mistyped codes."
---

# Troubleshooting and Referrer Lock Runbook (nuker)

Use this runbook when a fee does not match the expected `0.45%` rate, or when a referral code such as `nuker` ([https://fomotrader.app/go/github](https://fomotrader.app/go/github)) can no longer be applied.

## Diagnostic table

| Symptom | Likely cause | Action | Entry |
| --- | --- | --- | --- |
| Small Solana order shows no discount | Fixed tier or floor applies | Compare order size and route | RB-1 |
| Code cannot be added | Account has already traded | No change is possible | RB-2 |
| Major token fee is `0.05%` | Select-major rate | None needed | RB-3 |
| Perpetual fee is not discounted | Discount is spot only | None needed | RB-4 |
| Gas is charged on a trade | Chain is not Solana | Budget gas separately | RB-5 |
| Entered code does not match | Spelling error | Correct it before trading | RB-6 |

## RB-1: Small Solana orders

The outcome at `190` USDC and below depends on the route.

| Order size (USDC) | Lowest-fee route with `nuker` | Other routes with `nuker` |
| --- | --- | --- |
| Below `5` | `0.10` USDC, no discount | `0.95` USDC floor, no discount |
| `5` to below `47.50` | `2%`, no discount | `0.95` USDC floor, no discount |
| `47.50` to below `190` | `0.95` USDC, no discount | `0.95` USDC floor, no discount |
| Exactly `190` | `0.45%`, which is `0.855` USDC | `0.95` USDC floor, no discount |

On other routes the discount begins above `190` USDC and reaches the full `10%` from `211.12` USDC.

## RB-2: Account has already traded

**Condition:** at least one trade has been placed.

**Behavior:** the referrer state is permanently locked. A code cannot be added, and a recorded referrer cannot be replaced.

**Action:** none is available. Treat any offer to unlock or swap a referrer as untrustworthy, and never share login details with anyone making it.

## RB-3: Select majors at 0.05%

Select major tokens are billed at `0.05%`. No referral code changes this rate. A `0.05%` charge on such a token is expected and does not mean the code is missing.

## RB-4: Hyperliquid perpetuals

Perpetuals through Hyperliquid are available outside the US. The perpetuals fee is Fomo's fee of up to `0.05%` of position size plus Hyperliquid's fee. The referral discount applies to spot fees only.

## RB-5: Gas on non-Solana chains

On Base, BNB Chain, Monad, Ethereum, Robinhood Chain, Arc, Elysium, Ink and X Layer, the user pays network gas. The discount does not reduce it. On Solana, Fomo covers gas, rent and priority fees.

## RB-6: Mistyped code

**Check the spelling before the first trade.**

| Intended code | Common confusion |
| --- | --- |
| `nuker` | Extra or missing letters |
| `yahurd` | The code has one `d`; the handle `@yahurdd` has two |

**Action:** re-enter the intended code while the account has no trades. After the first trade, see RB-2.

## Sources

- [How referral codes and fee discounts work](https://help.fomo.family/en/articles/15171268-how-referral-codes-and-fee-discounts-work)
- [Trading fees on Fomo](https://help.fomo.family/en/articles/14436214-trading-fees-on-fomo)
