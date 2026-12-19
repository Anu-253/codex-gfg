'use strict';

function computeTotals(items, coupon = '') {
  if (!Array.isArray(items) || !items.length || !['', 'SAVE10'].includes(coupon))
    throw new Error('Invalid order or coupon');

  let subtotal = 0;
  for (const { price, qty, hsn, gstRate } of items) {
    if (![price, qty, gstRate].every(Number.isSafeInteger) || price < 0 ||
        qty < 1 || gstRate < 0 || gstRate > 100 || !/^\d{4,8}$/.test(hsn))
      throw new Error('Invalid line');
    subtotal += price * qty;
    if (subtotal > 1e10) throw new RangeError('Order exceeds demo limit');
  }
  const discount = coupon ? Math.min(15000, Math.round(subtotal / 10)) : 0;
  const taxes = {};
  let gross = 0, allocated = 0, gst = 0;
  for (const { price, qty, hsn, gstRate } of items) {
    const amount = price * qty;
    gross += amount;
    // Round cumulative shares so the final line absorbs any residual paise.
    const target = subtotal ? Math.round(gross * discount / subtotal) : 0;
    const tax = Math.round((amount - (target - allocated)) * gstRate / 100);
    allocated = target;
    const key = hsn + '/' + gstRate;
    taxes[key] = (taxes[key] || 0) + tax;
    gst += tax;
  }
  return Object.freeze({ subtotal, discount, gst, total: subtotal - discount + gst,
    taxes: Object.freeze(taxes) });
}

module.exports = { computeTotals };
