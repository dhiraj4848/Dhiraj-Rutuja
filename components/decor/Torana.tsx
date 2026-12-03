"use client";

import { motion } from "framer-motion";

const LEAVES = 13;

// Mango-leaf thoranam across the top. Leaves unfold one after another.
export default function Torana({ delay = 0 }: { delay?: number }) {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "22%", zIndex: 1 }}>
      {/* string */}
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" style={{ position: "absolute", top: 0, width: "100%", height: 40 }}>
        <path d="M0 6 Q200 34 400 6" stroke="#8a5a2b" strokeWidth="2" fill="none" />
      </svg>
      <div style={{ display: "flex", justifyContent: "space-around", padding: "0 6%" }}>
        {Array.from({ length: LEAVES }).map((_, i) => {
          const sag = Math.sin((i / (LEAVES - 1)) * Math.PI) * 22; // follow the curve
          const isFlower = i % 4 === 2;
          return (
            <motion.div
              key={i}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ delay: delay + i * 0.06, duration: 0.6, ease: "easeOut" }}
              style={{ transformOrigin: "top", marginTop: 4 + sag }}
            >
              {isFlower ? (
                <span style={{ display: "block", width: 18, height: 18, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #ffb35c, #e0640c)" }} />
              ) : (
                <svg width="20" height="56" viewBox="0 0 20 56">
                  <path d="M10 0 C 22 18, 18 40, 10 56 C 2 40, -2 18, 10 0Z" fill={i % 2 ? "#4c9a3f" : "#3c8433"} />
                  <path d="M10 2 L10 54" stroke="#2f6b2a" strokeWidth="1" />
                </svg>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
