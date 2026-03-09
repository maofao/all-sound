import type { HTMLAttributes } from "react";
import styles from "./display.module.css";

export type DisplayProps = HTMLAttributes<HTMLDivElement> & {
  lines: string[];
};

export function Display({ lines, className, ...props }: DisplayProps) {
  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      role="img"
      aria-label={lines.join(" ")}
      {...props}
    >
      {lines.map((line, i) => (
        <span key={i} className={styles.line}>
          {line || "\u00a0"}
        </span>
      ))}
    </div>
  );
}
