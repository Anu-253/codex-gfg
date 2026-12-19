# Repository Guidelines

## Project structure

Start with `demo.js` for a synthetic capped order. Checkout lives in `lib/pricing.js`. The invoice adapter in `lib/invoice.js` accepts the snapshot returned by checkout. Keep billing decisions in pricing so invoices remain reproducible after coupon changes. The original POS server and database are outside this example.

## Development and testing

Use Node.js 22 or 24. Run `node demo.js` to inspect a receipt in paise. Run `npm test` for the full suite or `node --test test/invoice.test.js` for invoice checks. No build or package installation is necessary.

## Style and test conventions

Use CommonJS, two spaces, single quotes and camelCase. Keep money in integer paise. State the rounding rule when adding discount or tax calculations. There is no configured formatter, linter or coverage threshold.

Name test files `test/*.test.js`. Use node:test and strict assertions with independent expected amounts. For tax changes, include mixed slabs and a boundary case. Check both checkout and the printed figures. Keep fixtures synthetic and in memory.

## Changes and review

The short history establishes no formal commit convention. Use imperative subjects such as “Check discount allocation across GST slabs”. Explain the billing rule, link the ticket if available and include the test command and result in each pull request. Update challenge-submission evidence when behavior changes. Never commit credentials, customer records or raw private transcripts.
