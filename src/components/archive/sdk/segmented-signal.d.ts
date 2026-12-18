export interface SegmentSignalOptions {
  value: number;
  segments?: number;
  filled?: number;
  revealValue?: boolean;
}
export interface SegmentedSignal {
  amount: number;
  target: number;
  count: number;
  complete: boolean;
  bar: string;
  current: number;
}
export function segmentSignal(options: SegmentSignalOptions): SegmentedSignal;
