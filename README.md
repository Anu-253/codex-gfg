# ShopLedger invoice reconciliation

[Challenge report](challenge-submission/CODEX_EVIDENCE_PACK.md) · [Test output](challenge-submission/TEST_EVIDENCE.md) · [Contributor guide](AGENTS.md)

This standalone Node.js example reconstructs the billing requirements from a workshop transcript. The original ShopLedger application was unavailable. This repository contains no customer database, admin key or live checkout integration.

## Run locally

Use Node.js 22 or 24. Run `node --test` (or `npm test`) and `node demo.js` from the repository root. No install, server, configuration or external service is required.

## Billing contract

Prices are integer paise before GST. Each line supplies an HSN code and a GST rate in whole percentage points. SAVE10 takes 10% off the subtotal, capped at ₹150. Allocate the discount proportionally using cumulative rounding in input order, then round GST to the nearest paise per line. Group taxes by HSN and rate. The invoice reads a frozen checkout snapshot so later price changes cannot change the receipt.

The examples are synthetic. Confirm allocation and rounding against the original checkout before integration. The module excludes returns, persistence and tax-code lookup.
