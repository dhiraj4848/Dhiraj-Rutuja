"use client";

import { motion } from "framer-motion";
import { EASE as ease } from "@/lib/motion";

// Red and ivory silk drapes slide in from both sides and knot in the centre.
export default function Drapes() {
  const view = { once: true, amount: 0.3 } as const;

  return (
    <div style={{ position: "relative", width: "100%", height: "52svh", overflow: "hidden" }}>
      <motion.svg
        viewBox="0 0 200 300"
        preserveAspectRatio="none"
        initial={{ x: "-100%" }}
        whileInView={{ x: 0 }}
        viewport={view}
        transition={{ duration: 1.2, ease }}
        style={{ position: "absolute", left: 0, top: 0, width: "56%", height: "100%" }}
      >
        <path d="M0 0 H150 C 120 90, 200 150, 190 190 C 140 230, 60 260, 0 300Z" fill="#b3261e" />
        <path d="M150 0 C 120 90, 200 150, 190 190 L182 192 C 190 150, 112 90, 142 0Z" fill="#d9a441" />
        {[40, 90, 140, 190, 240].map((y) => (
          <path key={y} d={`M0 ${y} Q 60 ${y + 20} 120 ${y + 10}`} stroke="#8e1b15" strokeOpacity=".35" fill="none" />
        ))}
      </motion.svg>

      <motion.svg
        viewBox="0 0 200 300"
        preserveAspectRatio="none"
        initial={{ x: "100%" }}
        whileInView={{ x: 0 }}
        viewport={view}
        transition={{ duration: 1.2, ease, delay: 0.15 }}
        style={{ position: "absolute", right: 0, top: 0, width: "56%", height: "100%" }}
      >
        <path d="M200 0 H50 C 80 90, 0 150, 10 190 C 60 230, 140 260, 200 300Z" fill="#f4ead6" />
        <path d="M50 0 C 80 90, 0 150, 10 190 L18 192 C 10 150, 88 90, 58 0Z" fill="#d9a441" />
        {[40, 90, 140, 190, 240].map((y) => (
          <path key={y} d={`M200 ${y} Q 140 ${y + 20} 80 ${y + 10}`} stroke="#c9b48c" strokeOpacity=".5" fill="none" />
        ))}
      </motion.svg>

      {/* the knot */}
      <motion.div
        initial={{ scale: 0, rotate: -40 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={view}
        transition={{ type: "spring", stiffness: 140, damping: 12, delay: 1.1 }}
        style={{
          position: "absolute",
          left: "50%",
          top: "62%",
          width: 46,
          height: 46,
          marginLeft: -23,
          borderRadius: "50% 50% 50% 8%",
          background: "radial-gradient(circle at 35% 35%, #f0c35a, #b08a4a)",
          boxShadow: "0 6px 16px rgba(0,0,0,.25)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 70%, var(--paper))" }} />
    </div>
  );
}
