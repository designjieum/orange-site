"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * 배경 이미지를 스크롤에 따라 아주 조금(±6%) 움직인다.
 * 1024px 미만과 동작 줄이기 설정에서는 움직이지 않는다.
 */
export function Parallax({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const on = desktop && !reduce;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className={`size-full ${on ? "scale-[1.14]" : ""}`} style={on ? { y } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
