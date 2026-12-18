import { segmentSignal } from "./segmented-signal.js";

/** Thin archive adapter; preserves the original block-character readout. */
export function createArchiveBindings(React) {
  const h = React.createElement;
  function SignalReadout({ value, segments=10, filled, revealValue=true, label="Signal quality", className="", barClassName="whitespace-pre", valueClassName="ml-3" }) {
    const s = segmentSignal({value,segments,filled,revealValue});
    return h("p", {className},
      h("span", {role:"meter", "aria-label":label, "aria-valuemin":0, "aria-valuemax":100, "aria-valuenow":s.current},
        h("span", {className:barClassName, "aria-hidden":true},s.bar),
        h("span", {className:valueClassName, "aria-hidden":true},s.complete ? s.amount+"%" : "\u00a0")
      )
    );
  }
  return { SignalReadout };
}
