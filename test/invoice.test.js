const test = require('node:test');
const assert = require('node:assert/strict');
const { computeTotals } = require('../lib/pricing');
const { computeInvoiceFigures } = require('../lib/invoice');

const line = (price, gstRate, qty = 1, hsn = '1001') => ({ price, qty, gstRate, hsn });
const cases = [
  ['1001 mixed GST', [line(10000, 5), line(20000, 12, 1, '2002')], '',
    30000, 0, 2900, 32900, { '1001/5': 500, '2002/12': 2400 }],
  ['1002 SAVE10 before GST', [line(50000, 12)], 'SAVE10',
    50000, 5000, 5400, 50400, { '1001/12': 5400 }],
  ['1004 capped SAVE10', [line(112000, 5, 2)], 'SAVE10',
    224000, 15000, 10450, 219450, { '1001/5': 10450 }],
  ['1008 all 18 percent', [line(5000, 18), line(2500, 18, 2)], '',
    10000, 0, 1800, 11800, { '1001/18': 1800 }],
  ['mixed rates with cap', [line(100000, 5), line(100000, 12)], 'SAVE10',
    200000, 15000, 15725, 200725, { '1001/5': 4625, '1001/12': 11100 }],
  ['zero subtotal', [line(0, 5)], 'SAVE10', 0, 0, 0, 0, { '1001/5': 0 }],
  ['half paise tax rounds up', [line(10, 5)], '', 10, 0, 1, 11, { '1001/5': 1 }]
];
for (const [name, items, coupon, subtotal, discount, gst, total, taxes] of cases) {
  test(name, () => {
    const expected = { subtotal, discount, gst, total, taxes };
    const billed = computeTotals(items, coupon);
    assert.deepEqual(billed, expected);
    items[0].price = 0;
    assert.deepEqual(computeInvoiceFigures(billed), expected);
  });
}
test('reject invalid quantity', () => assert.throws(() => computeTotals([line(10, 5, 0)])));
test('reject unknown coupon', () => assert.throws(() => computeTotals([line(10, 5)], 'BAD')));
