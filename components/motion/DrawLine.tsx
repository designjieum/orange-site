"use client";

import { motion } from "motion/react";

/**
 * 화면에 들어오면 왼쪽에서 오른쪽으로 그어지는 도면 선 (치수선 긋기).
 * 동작 줄이기 설정이면 MotionConfig(reducedMotion="user")에 따라 바로 최종 상태로 보인다.
 */
export function DrawLine({
  className = "",
  delay = 0,
  axis = "x",
}: {
  className?: string;
  delay?: number;
  axis?: "x" | "y";
}) {
  const from = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const to = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <motion.span
      aria-hidden
      className={`draw-line block ${axis === "x" ? "origin-left" : "origin-top"} ${className}`}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
