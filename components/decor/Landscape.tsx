"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Layered landscape: far hills, river, near trees. Each layer scrolls at a different speed.
export default function Landscape() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [-10, 30]);
  const mid = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const near = useTransform(scrollYProgress, [0, 1], [40, -30]);

  return (
    <div ref={ref} style={{ position: "relative", width: "100%", height: 220, marginTop: 40, overflow: "hidden" }}>
      <motion.svg style={{ y: far, position: "absolute", inset: 0 }} viewBox="0 0 400 220" preserveAspectRatio="none" width="100%" height="100%">
        <circle cx="300" cy="70" r="26" fill="#f6c76b" opacity=".7" />
        <path d="M0 120 Q80 70 160 110 T320 95 T400 105 V220 H0Z" fill="#b9c79a" opacity=".7" />
      </motion.svg>
      <motion.svg style={{ y: mid, position: "absolute", inset: 0 }} viewBox="0 0 400 220" preserveAspectRatio="none" width="100%" height="100%">
        <path d="M0 150 Q100 125 200 145 T400 140 V220 H0Z" fill="#8fae6a" />
        <path d="M0 175 C 120 150, 220 200, 400 165 V185 C 230 215, 120 170, 0 195Z" fill="#8cc2c9" />
        {/* small temple tower */}
        <path d="M186 150 h28 l-4 -14 h-20z M190 136 h20 l-3 -12 h-14z M194 124 h12 l-6 -12z" fill="#d9a441" />
      </motion.svg>
      <motion.svg style={{ y: near, position: "absolute", inset: 0 }} viewBox="0 0 400 220" preserveAspectRatio="none" width="100%" height="100%">
        {[20, 60, 110, 290, 340, 380].map((x, i) => (
          <circle key={x} cx={x} cy={200 - (i % 2) * 10} r={22 + (i % 3) * 6} fill={i % 2 ? "#5f8f43" : "#6fa34d"} />
        ))}
        <rect x="0" y="205" width="400" height="20" fill="#5f8f43" />
      </motion.svg>
      {/* fade into the paper */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(var(--paper), transparent 35%)" }} />
    </div>
  );
}
