# Test evidence

## Historical workshop

The supplied audit reports four passes and one failure. The invoice showed a discount of ₹264.32 instead of ₹150. The original terminal log was unavailable. No original source fix was verified.

## Standalone example

Node.js v24.22.3, Linux. Coverage was not measured. Captured output follows.

```text
$ npm test

> invoice-reconciliation-example@1.0.0 test
> node --test

✔ 1001 mixed GST (3.695598ms)
✔ 1002 SAVE10 before GST (0.457565ms)
✔ 1004 capped SAVE10 (0.412782ms)
✔ 1008 all 18 percent (4.432283ms)
✔ mixed rates with cap (0.35282ms)
✔ zero subtotal (0.257852ms)
✔ half paise tax rounds up (0.263523ms)
✔ reject invalid quantity (0.896006ms)
✔ reject unknown coupon (0.339395ms)
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 160.985261
$ node demo.js
Synthetic receipt (paise) {
  subtotal: 224000,
  discount: 15000,
  gst: 10450,
  total: 219450,
  taxes: { '1001/5': 10450 }
}
```
