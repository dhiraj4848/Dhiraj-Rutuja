"use client";

import { motion } from "framer-motion";

export function BananaLeaf({ width = 70, fill = "#4c9a3f" }: { width?: number; fill?: string }) {
  return (
    <svg width={width} height={width * 2} viewBox="0 0 100 200">
      <path d="M50 200 C 10 150, 2 70, 44 0 C 82 60, 92 140, 50 200Z" fill={fill} />
      <path d="M50 200 Q 47 100 44 2" stroke="#2f6b2a" strokeWidth="2.5" fill="none" />
      {[30, 55, 80, 105, 130, 155].map((y) => (
        <g key={y} stroke="#2f6b2a" strokeWidth="1" opacity=".45">
          <path d={`M47 ${y} Q 30 ${y - 8} 14 ${y - 2}`} fill="none" />
          <path d={`M47 ${y} Q 64 ${y - 8} 82 ${y - 2}`} fill="none" />
        </g>
      ))}
    </svg>
  );
}

function Cluster({ side, delay }: { side: "left" | "right"; delay: number }) {
  const dir = side === "left" ? 1 : -1;
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 70, damping: 14, delay }}
      style={{
        position: "absolute",
        bottom: -20,
        left: side === "left" ? -10 : undefined,
        right: side === "right" ? -10 : undefined,
        transformOrigin: `${side} bottom`,
        display: "flex",
        alignItems: "flex-end",
        zIndex: 1,
      }}
    >
      {[-28, 0, 26].map((r, i) => (
        <div key={r} style={{ transform: `rotate(${r * dir}deg)`, transformOrigin: "bottom center", marginLeft: i ? -40 : 0 }}>
          <BananaLeaf width={60 + i * 6} fill={i === 1 ? "#58a948" : "#4c9a3f"} />
        </div>
      ))}
    </motion.div>
  );
}

// Banana leaves that grow out of the hero's bottom corners.
export default function BananaLeaves({ delay = 0 }: { delay?: number }) {
  return (
    <>
      <Cluster side="left" delay={delay} />
      <Cluster side="right" delay={delay + 0.15} />
    </>
  );
}
