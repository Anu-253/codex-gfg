'use strict';

// Use the billed amounts even if today's coupon rules have changed.
function computeInvoiceFigures({ subtotal, discount, gst, total, taxes }) {
  return { subtotal, discount, gst, total, taxes: { ...taxes } };
}

module.exports = { computeInvoiceFigures };
