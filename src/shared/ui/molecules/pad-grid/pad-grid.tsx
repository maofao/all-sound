"use client";

import { Pad } from "@/shared/ui/atoms/pad";
import styles from "./pad-grid.module.css";

export type PadGridProps = {
  count?: number;
  onPadPress?: (index: number) => void;
};

const DEFAULT_COUNT = 4;

export function PadGrid({ count = DEFAULT_COUNT, onPadPress }: PadGridProps) {
  return (
    <div className={styles.grid} role="group" aria-label="Pads">
      {Array.from({ length: count }, (_, i) => (
        <Pad
          key={i}
          aria-label={`Pad ${i + 1}`}
          onPadPress={() => onPadPress?.(i)}
        />
      ))}
    </div>
  );
}
