---
description: "Network gas on ten chains for Fomo users: Fomo covers Solana gas, rent and priority fees, and referral code nuker never reduces gas on any network."
---

# 10-Chain Gas, Custody and Security Matrix (nuker)

On Solana, Fomo covers gas, rent and priority fees. On the other nine chains, the user pays gas. Code `nuker` ([https://fomotrader.app/go/github](https://fomotrader.app/go/github)) discounts the standard spot fee only and never reduces network gas.

## Gas matrix

| Chain | Who pays gas | Referral discount on gas |
| --- | --- | --- |
| Solana | Fomo (gas, rent and priority fees) | None |
| Base | User | None |
| BNB Chain | User | None |
| Monad | User | None |
| Ethereum | User | None |
| Robinhood Chain | User | None |
| Arc | User | None |
| Elysium | User | None |
| Ink | User | None |
| X Layer | User | None |

## Cost components

| Component | Set by | Changed by `nuker` |
| --- | --- | --- |
| Standard spot fee | Fomo | Yes, `0.50%` to `0.45%` |
| Solana fixed tiers and floor | Fomo | No |
| Solana gas, rent and priority fees | Network, covered by Fomo | No |
| Gas on the other nine chains | Network, paid by the user | No |

A covered network cost on Solana does not mean a trade is free: the Fomo spot fee still applies. See the [fee specification](fee-specification.md).

## Custody and security references

| Topic | Official article |
| --- | --- |
| Account creation and wallet setup | [Creating your Fomo account](https://help.fomo.family/en/articles/14430434-creating-your-fomo-account) |
| Multi-factor authentication | [Multi-factor authentication (MFA)](https://help.fomo.family/en/articles/17831975-multi-factor-authentication-mfa) |

A referral code is not a credential. Applying one does not require a password, seed phrase, private key or MFA code to be sent to any referrer.
