"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader({ onComplete }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (onComplete) onComplete();
    }, 2500); // 2.5 seconds for the intro

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black w-screen h-screen overflow-hidden"
        >
          {/* Background Decor */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center gap-8">
            {/* Spinner (Inlined SVG for guaranteed visibility) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative w-48 h-24 sm:w-64 sm:h-32 flex items-center justify-center text-[#3A82F7]"
            >
              <svg
                viewBox="0 0 300 150"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray="300 385"
                  strokeDashoffset="0"
                  d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    calcMode="spline"
                    dur="3.1s"
                    values="685;-685"
                    keySplines="0 0 1 1"
                    repeatCount="indefinite"
                  />
                </path>
              </svg>
            </motion.div>

            {/* Brand Text */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col items-center gap-2 animate-pulse"
            >
              <span className="text-white/50 text-[20px] sm:text-xs font-medium tracking-[0.4em] uppercase text-center">
                Webnex Designs
              </span>
              <div className="h-[1px] w-16 bg-white/20" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
