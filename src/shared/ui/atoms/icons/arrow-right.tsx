"use client";

import type { SVGProps } from "react";

export type ArrowRightIconProps = SVGProps<SVGSVGElement>;

export function ArrowRightIcon({ width = 20, height = 20, ...props }: ArrowRightIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
