"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { invite } from "@/lib/invite";

// Monogram splash that fades away to reveal the hero (reel: first ~0.5 s).
export default function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Always open on the first page: don't let the browser restore scroll.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    document.body.classList.add("locked");
    const t = setTimeout(() => setShow(false), 1600);
    return () => {
      clearTimeout(t);
      document.body.classList.remove("locked");
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => document.body.classList.remove("locked")}>
      {show && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            display: "grid",
            placeItems: "center",
            background: "var(--cream)",
          }}
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: "var(--red)",
              color: "#fff",
              boxShadow: "0 8px 30px rgba(179,38,30,.35)",
            }}
          >
            <span className="monogram" style={{ fontSize: 52, lineHeight: 1 }}>
              {invite.monogram}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
