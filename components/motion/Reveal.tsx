"use client";

import { motion } from "motion/react";

/**
 * 스크롤 연동 순차 등장. 같은 목록 안에서 index로 0.06s씩 늦게 나온다.
 * 동작 줄이기 설정이면 globals.css의 .reveal 규칙으로 바로 최종 상태.
 */
export function Reveal({
  children,
  index = 0,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
