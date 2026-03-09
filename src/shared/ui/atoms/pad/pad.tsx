"use client";

import type { ButtonHTMLAttributes } from "react";
import styles from "./pad.module.css";

export type PadProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  onPadPress?: () => void;
};

export function Pad({ onPadPress, onClick, ...props }: PadProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onPadPress?.();
    onClick?.(e);
  };

  return (
    <button
      type="button"
      className={styles.pad}
      onClick={handleClick}
      aria-label="Pad"
      {...props}
    />
  );
}
