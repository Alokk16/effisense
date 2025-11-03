"use client";
import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

// Helper function for class names (replaces cn utility)
const tw = (...classes) => classes.filter(Boolean).join(' ');

export const StickyScroll = ({
  content,
  contentClassName,
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cards = content.length;
    const breakpoint = 1 / cards;
    const currentCard = Math.floor(latest / breakpoint);
    if (currentCard !== activeCard) {
      setActiveCard(currentCard);
    }
  });

  // --- REMOVED DARK BACKGROUNDS ---
  // const backgroundColors = [
  //   "var(--neutral-900)",
  //   "var(--black)",
  //   "var(--slate-900)",
  // ];

  return (
    <motion.div
      ref={ref}
      // --- CHANGED: Removed style prop, added light background class ---
      className="h-[40rem] overflow-y-auto relative rounded-md p-10 bg-neutral-50"
    >
      <div className="relative flex justify-center space-x-10">
        <div className="div relative flex items-start px-4">
          <div className="max-w-2xl">
            {content.map((item, index) => (
              <div key={item.title + index} className="my-20">
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                  // --- CHANGED: text-slate-100 to text-black ---
                  className="text-2xl font-bold text-black"
                >
                  {item.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                  // --- CHANGED: text-slate-300 to text-neutral-600 ---
                  className="text-kg text-neutral-600 max-w-sm mt-10"
                >
                  {item.description}
                </motion.p>
              </div>
            ))}
            <div className="h-40" />
          </div>
        </div>
        <div
          className={tw(
            "hidden lg:block h-60 w-80 rounded-md bg-white sticky top-10 overflow-hidden",
            contentClassName
          )}
        >
          {content[activeCard] ? content[activeCard].content : null}
        </div>
      </div>
    </motion.div>
  );
};