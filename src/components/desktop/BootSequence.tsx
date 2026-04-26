"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useOsStore } from "@/store/osStore";

export default function BootSequence() {
  const { finishBoot } = useOsStore();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const messages = ["Initializing...", "Loading workspace...", "Hello", "Welcome"];

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(1), 500);
    const timer2 = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer2);
          setTimeout(() => setPhase(2), 500); // fade out
          setTimeout(() => finishBoot(), 1500); // end boot
          return 100;
        }
        // Randomize progress jumps
        return p + Math.random() * 15;
      });
    }, 300);

    return () => {
      clearTimeout(timer1);
      clearInterval(timer2);
    };
  }, [finishBoot]);

  return (
    <motion.div 
      className="absolute inset-0 bg-black flex flex-col items-center justify-center z-50 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: phase === 2 ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-12"
      >
        {/* Apple-like Logo (using a custom SVGs or abstract shape) */}
        <div className="w-20 h-20 bg-gradient-to-tr from-zinc-200 to-zinc-500 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
          <div className="w-10 h-10 border-4 border-black rounded-full" />
        </div>

        <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 bottom-0 bg-white"
            initial={{ width: "0%" }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
          />
        </div>
        
        <div className="text-xs text-zinc-500 font-mono h-4">
          {messages[Math.min(Math.floor(progress / 25), 3)]}
        </div>
      </motion.div>
    </motion.div>
  );
}
