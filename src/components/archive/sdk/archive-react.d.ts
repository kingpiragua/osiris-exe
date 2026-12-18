import type * as React from "react";
export interface SignalReadoutProps {
  value: number;
  segments?: number;
  filled?: number;
  revealValue?: boolean;
  label?: string;
  className?: string;
  barClassName?: string;
  valueClassName?: string;
}
export function createArchiveBindings(runtime: Pick<typeof React,"createElement">): {
  SignalReadout: React.ComponentType<SignalReadoutProps>;
};
