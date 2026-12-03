"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

const FLOWERS = 16;

// A hanging marigold string: drops in from above, then sways forever.
export default function Garland({ side, delay = 0 }: { side: "left" | "right"; delay?: number }) {
  return (
    <motion.div
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.3, delay, ease: EASE }}
      style={{ position: "absolute", top: 0, left: side === "left" ? "4%" : undefined, right: side === "right" ? "4%" : undefined, height: "68%", zIndex: 1 }}
    >
      <motion.div
        animate={{ rotate: side === "left" ? [-1.2, 1.2] : [1.2, -1.2] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: delay + 1.3 }}
        style={{ transformOrigin: "top center", display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        {Array.from({ length: FLOWERS }).map((_, i) => (
          <div key={i} style={{ position: "relative", marginTop: i === 0 ? 0 : -4 }}>
            <span
              style={{
                display: "block",
                width: 26,
                height: 26,
                borderRadius: "50%",
                background:
                  i % 3 === 2
                    ? "radial-gradient(circle at 40% 35%, #ffe07a, #f2b31b 60%, #c98a0c)"
                    : "radial-gradient(circle at 40% 35%, #ffb35c, #f07b12 60%, #b8520a)",
                boxShadow: "inset 0 -3px 5px rgba(0,0,0,.2)",
              }}
            />
            {i % 4 === 3 && (
              <span
                style={{
                  position: "absolute",
                  top: 8,
                  left: side === "right" ? -10 : undefined,
                  right: side === "left" ? -10 : undefined,
                  width: 14,
                  height: 7,
                  borderRadius: "0 100% 0 100%",
                  background: "var(--leaf)",
                }}
              />
            )}
          </div>
        ))}
        {/* tassel */}
        <span style={{ width: 2, height: 18, background: "var(--gold)" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--red)" }} />
      </motion.div>
    </motion.div>
  );
}
