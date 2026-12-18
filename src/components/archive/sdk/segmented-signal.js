/** Pure math used by both the SDK and the OSIRIS archive; no React dependency. */
export function segmentSignal({ value, segments = 10, filled, revealValue = true }) {
  if (!Number.isFinite(value)) throw new TypeError("Signal must be finite");
  if (!Number.isInteger(segments) || segments < 1 || segments > 40) throw new RangeError("Segments must be 1–40");
  const amount = Math.min(100, Math.max(0, Math.round(value)));
  const target = Math.floor(amount / 100 * segments);
  if (filled !== undefined && !Number.isFinite(filled)) throw new TypeError("Filled signal must be finite");
  const count = filled === undefined ? target : Math.max(0, Math.min(target, Math.floor(filled)));
  const complete = count >= target && revealValue;
  return { amount, target, count, complete, bar: "█".repeat(count) + "░".repeat(segments-count), current: complete ? amount : Math.floor(count/segments*100) };
}
