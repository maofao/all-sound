"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./button.module.css";

export type ButtonVariant = "primary";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
  iconRight?: ReactNode;
};

export function Button({
  variant = "primary",
  className,
  children,
  iconRight,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
      {iconRight != null ? <span className={styles.iconRight}>{iconRight}</span> : null}
    </button>
  );
}
