const { computeTotals } = require('./lib/pricing');
const { computeInvoiceFigures } = require('./lib/invoice');
const receipt = computeTotals([
  { price: 112000, qty: 2, hsn: '1001', gstRate: 5 }
], 'SAVE10');
console.log('Synthetic receipt (paise)', computeInvoiceFigures(receipt));
