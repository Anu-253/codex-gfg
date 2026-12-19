# ShopLedger Invoice Reconciliation

A standalone Node.js example that keeps invoice totals consistent with checkout, even when prices or coupon rules change after a sale.

[Quick start](#quick-start) · [Billing example](#billing-example) · [Test results](challenge-submission/TEST_EVIDENCE.md) · [Codex challenge report](challenge-submission/CODEX_EVIDENCE_PACK.md)

## Why the invoice uses a snapshot

When checkout and invoicing calculate discounts and Goods and Services Tax (GST) separately, a customer can receive an invoice that differs from the amount paid. This example calculates the bill once. Checkout returns a frozen record of the amounts charged, and the invoice reads those figures directly.

## Quick start

Use Node.js 22 or 24 with npm. The project has no external dependencies and requires no installation step, database, server or API key.

```bash
git clone https://github.com/Anu-253/codex-gfg.git
cd codex-gfg
node demo.js
npm test
```

The [demo](demo.js) prints a synthetic receipt in **paise**. The expected total is `219450`, equivalent to **₹2,194.50**.

## Billing example

A customer buys two items at ₹1,120 each. The `SAVE10` coupon offers 10% off, up to ₹150. The cap reduces the discount from ₹224 to ₹150 before GST is calculated.

| Component | Calculation | Amount |
|---|---|---:|
| Subtotal | 2 × ₹1,120 | ₹2,240.00 |
| Discount | Lower of ₹224 and ₹150 | −₹150.00 |
| Taxable amount | ₹2,240 − ₹150 | ₹2,090.00 |
| GST | 5% of ₹2,090 | ₹104.50 |
| **Invoice total** | **₹2,090 + ₹104.50** | **₹2,194.50** |

## Using the modules

```js
const { computeTotals } = require('./lib/pricing');
const { computeInvoiceFigures } = require('./lib/invoice');

const items = [
  { price: 112000, qty: 2, hsn: '1001', gstRate: 5 }
];

const billed = computeTotals(items, 'SAVE10');
const invoice = computeInvoiceFigures(billed);

console.log(invoice.total);           // 219450 paise
console.log(invoice.taxes['1001/5']); // 10450 paise
```

- [Checkout](lib/pricing.js) accepts pre-tax unit prices in integer paise and GST rates in whole percentage points. Omit the coupon argument for a full-price sale.
- **Mixed GST rates** are handled line by line. Checkout allocates the discount proportionally using cumulative rounding, rounds each line’s tax to the nearest paise, then groups tax by HSN code and rate.
- [Invoice generation](lib/invoice.js) copies the subtotal, discount, GST, total and tax breakdown from the checkout snapshot. It never looks up current prices.

## Verification

The [recorded run](challenge-submission/TEST_EVIDENCE.md) passed **9 of 9 tests** on Node.js 24.22.3. The [test suite](test/invoice.test.js) checks mixed rates, capped and uncapped discounts, zero-value orders, rounding, invalid quantities and unknown coupons. It also changes item prices after checkout to verify that the invoice retains the original amounts.

## Scope and contribution

This project uses synthetic orders derived from a ShopLedger workshop. The original point-of-sale application was unavailable for integration testing. The example keeps receipts in memory and expects callers to supply tax rates. Production integration would require persistent order records and validation against the store’s tax and rounding rules.

See the [contributor guide](AGENTS.md) for coding conventions and the [submission checklist](challenge-submission/SUBMISSION_CHECKLIST.md) for outstanding work.
