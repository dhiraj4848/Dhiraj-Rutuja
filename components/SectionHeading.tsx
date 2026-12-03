"use client";

import { motion } from "framer-motion";
import { blurUp, inViewOnce, stagger } from "@/lib/motion";

export default function SectionHeading({ script, title }: { script: string; title: string }) {
  return (
    <motion.div variants={stagger(0.18)} initial="hidden" whileInView="show" viewport={inViewOnce}>
      <motion.p variants={blurUp} className="script" style={{ fontSize: 28, color: "var(--gold)" }}>
        {script}
      </motion.p>
      <motion.span variants={blurUp} style={{ display: "block", color: "var(--gold)", fontSize: 12 }}>
        ◆
      </motion.span>
      <motion.h2 variants={blurUp} className="caps" style={{ fontSize: 22, fontWeight: 400 }}>
        {title}
      </motion.h2>
    </motion.div>
  );
}
