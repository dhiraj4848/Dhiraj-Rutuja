"use client";

import { motion } from "framer-motion";

// Brass standing lamp (kuthuvilakku) with a flickering flame.
export default function Lamp({ height = 200 }: { height?: number }) {
  return (
    <svg width={height * 0.4} height={height} viewBox="0 0 80 200" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0" stopColor="#9b6b1e" />
          <stop offset=".5" stopColor="#f0c35a" />
          <stop offset="1" stopColor="#8a5c16" />
        </linearGradient>
      </defs>
      <motion.ellipse
        cx="40"
        cy="18"
        rx="5"
        ry="12"
        fill="#ffb020"
        animate={{ scaleY: [1, 1.18, 0.92, 1.1, 1], opacity: [0.95, 1, 0.85, 1, 0.95] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "40px 30px", filter: "drop-shadow(0 0 8px #ffcc55)" }}
      />
      <ellipse cx="40" cy="22" rx="2" ry="5" fill="#fff4c2" />
      <path d="M18 34 Q40 50 62 34 L58 30 H22Z" fill="url(#brass)" />
      <rect x="37" y="44" width="6" height="110" fill="url(#brass)" />
      {[70, 100, 130].map((y) => (
        <ellipse key={y} cx="40" cy={y} rx="9" ry="4" fill="url(#brass)" />
      ))}
      <path d="M40 150 C 20 170, 14 186, 10 196 H70 C 66 186, 60 170, 40 150Z" fill="url(#brass)" />
    </svg>
  );
}
