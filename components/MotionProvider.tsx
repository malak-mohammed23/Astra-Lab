"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Animations respect the visitor's "reduce motion" system setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
