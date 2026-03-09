"use client";

import { Display } from "@/shared/ui/atoms/display";
import { PadGrid } from "@/shared/ui/molecules/pad-grid";
import styles from "./sp-1200-panel.module.css";

export type Sp1200PanelProps = {
  displayLines: string[];
  onPadPress?: (index: number) => void;
};

export function Sp1200Panel({ displayLines, onPadPress }: Sp1200PanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.displayWrap}>
        <Display lines={displayLines} />
      </div>
      <div className={styles.padsWrap}>
        <PadGrid onPadPress={onPadPress} />
      </div>
    </div>
  );
}
