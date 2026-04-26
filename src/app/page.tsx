"use client";

import { useEffect, useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ArchiveSection from "@/components/sections/ArchiveSection";
import DesktopEnvironment from "@/components/desktop/DesktopEnvironment";
import { useOsStore } from "@/store/osStore";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const { isBooting, isBooted } = useOsStore();
  
  // We lock scroll if booted or booting
  useEffect(() => {
    if (isBooting || isBooted) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isBooting, isBooted]);

  return (
    <main className="relative min-h-screen bg-black text-white w-full overflow-hidden">
      {/* Background grain/grid */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-20" 
           style={{ 
             backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', 
             backgroundSize: '4rem 4rem' 
           }} 
      />
      
      <div className="relative z-10 w-full">
        <HeroSection />
        <AboutSection />
        <ArchiveSection />
      </div>

      <AnimatePresence>
        {(isBooting || isBooted) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
          >
            <DesktopEnvironment />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
