"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download } from "lucide-react";
import { profile } from "@/lib/data";

// Phones only: once the Hero's own "Download CV" button has scrolled away,
// keep a way to grab the CV within thumb reach.
export function MobileCvButton() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 700));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={profile.cv}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-accent-button px-5 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.8)] lg:hidden print:hidden"
        >
          <Download size={15} aria-hidden="true" />
          Download CV
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
