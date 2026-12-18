"use client";

import React, { useEffect, useRef, useState } from "react";
import { createArchiveBindings } from "./sdk/archive-react.js";
import { segmentSignal } from "./sdk/segmented-signal.js";

const { SignalReadout } = createArchiveBindings(React);

interface SignalQualityProps {
  /** 0–100. */
  value: number;
  segments?: number;
  className?: string;
  onComplete?: () => void;
}

/** Preserve the archive's authored segment-by-segment recovery and typography. */
export default function SignalQuality({
  value,
  segments = 10,
  className = "",
  onComplete,
}: SignalQualityProps) {
  const { target } = segmentSignal({ value, segments });
  const [filled, setFilled] = useState(0);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (filled >= target) {
      if (doneRef.current) return;
      const timer = window.setTimeout(() => {
        if (doneRef.current) return;
        doneRef.current = true;
        onCompleteRef.current?.();
      }, reduced ? 0 : 250);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(
      () => setFilled((previous) => reduced ? target : Math.min(target, previous + 1)),
      reduced ? 0 : 95,
    );
    return () => window.clearTimeout(timer);
  }, [filled, target]);

  return (
    <SignalReadout
      value={value}
      segments={segments}
      filled={filled}
      className={className}
      label="Signal quality"
    />
  );
}
