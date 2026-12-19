# Build with Codex | ShopLedger invoice reconciliation

**Finding.** The supplied workshop audit reports seven differences in eight orders. In case 1004, checkout recorded ₹2,194.50 while the invoice showed ₹2,378.88, an overstatement of ₹184.38. The original code was unavailable for retesting. This repository demonstrates a separate solution with synthetic inputs.

## What changed

Shop staff need the printed bill to match the sale. The workshop described a Node.js and Express POS with inventory, credit balances and JSON storage. Its invoice path recalculated tax and coupons. This example instead passes a frozen checkout record to the invoice function. It does not implement persistent storage.

For a synthetic ₹2,240 order at 5% GST, SAVE10 would deduct ₹224 before the cap. The ₹150 cap leaves ₹2,090 taxable. GST adds ₹104.50. The resulting ₹2,194.50 matches the reported ledger amount. The original item mix remains unverified.

## Eight lifecycle stages

| Stage | Request and action | Evidence and outcome |
|---|---|---|
| Understand | Compare invoice figures with checkout. Review the supplied audit and workshop conversation. | Historical discrepancy identified. See [log](CODEX_CONVERSATION_LOG.md). |
| Plan | Preserve the cap and per-line rates. Separate the historical failure from reproducible examples. | README defines assumptions and scope. |
| Build | Implement calculations and invoice snapshot in CommonJS. | lib/pricing.js, lib/invoice.js and demo.js complete for the example. |
| Test | Model four requested cases and five additional checks with Node. | [Nine passed](TEST_EVIDENCE.md). Original regression unresolved. |
| Review | Compare expected paise with both functions and change item prices after billing. | Tests confirm snapshot stability. No formal peer review recorded. |
| Document | Generate the contributor guide and five evidence files. | AGENTS.md and this directory. |
| Ship | Prepare a public GitHub example without private records. | [Git evidence](GIT_EVIDENCE.md). No production deployment or portal receipt. |
| Automate | Make checks repeatable through npm test. | Local runner verified. No scheduled job or CI run claimed. |

## Contribution and reflection

The user defined the expected behavior, examples, scope and publication destination. Codex turned those examples into executable checks, reviewed the results and prepared the documentation. The earlier workshop reported a test-worker permission error and a successful retry. The missing checkout prevents verifying the real API, HTML output and historical orders.

The key lesson is to retain billed amounts with each order. Next, test the original renderer against sanitized fixtures, confirm rounding with the checkout implementation and check historical invoices after coupon changes. See the [remaining checks](SUBMISSION_CHECKLIST.md).

Project start date, original authorship and complete development history — Not available in accessible records.
