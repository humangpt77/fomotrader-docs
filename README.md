# Fomo Referral Code 2027 (nuker): Technical Reference

Source for an independent MkDocs reference covering the Fomo referral code `nuker`: spot fee rules, Solana fee tiers, network gas, troubleshooting and an Arabic page.

*Disclosure: Independent technical documentation maintained by `@yahurdd`, not affiliated with or endorsed by Fomo. `nuker` is `@yahurdd`'s own Fomo referral code.*

## Links

- Documentation: [https://github.com/humangpt77/fomotrader-docs/tree/main/docs](https://github.com/humangpt77/fomotrader-docs/tree/main/docs)
- Referral link for `nuker`: [https://fomotrader.app/go/github](https://fomotrader.app/go/github)
- Companion site: [https://fomotrader.app/](https://fomotrader.app/)

## Reference fee package

`src/fomoSpotFee.js` is an MIT-licensed reference package: the JavaScript fee function from the fee specification, described in the documentation at [https://github.com/humangpt77/fomotrader-docs/tree/main/docs](https://github.com/humangpt77/fomotrader-docs/tree/main/docs). See `LICENSE`. It is tested with:

```bash
npm test
```

## Local build

Use a virtual environment with Python 3.12:

```bash
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```
