"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { invite } from "@/lib/invite";
import SectionHeading from "./SectionHeading";

// Timeline-only block (no section wrapper) — composed into the Celebrations page.
export default function ScheduleTimeline() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 90%", "end 70%"] });
  // The centre line "draws" itself as you scroll.
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div className="cele-timeline-wrap">
      <SectionHeading script="Join us for the" title="Celebrations" />

      <div ref={listRef} className="timeline">
        <motion.div className="timeline-line" style={{ scaleY: lineScale }} />

        {invite.schedule.map((item, i) => {
          const fromRight = i % 2 === 0; // alternate sides, like the reel
          return (
            <div key={item.title + i} className={`t-row ${fromRight ? "right" : "left"}`}>
              <motion.span
                className="t-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              />
              <motion.div
                className="t-card"
                initial={{ opacity: 0, x: fromRight ? 60 : -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
              >
                <span className="t-chip">{item.time}</span>
                <p className="t-title">{item.title}</p>
                {item.note && <p className="small" style={{ letterSpacing: 0 }}>{item.note}</p>}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
