"use client";

import { motion } from "framer-motion";
import MenuBar from "./MenuBar";
import Dock from "./Dock";
import DesktopIcons from "./DesktopIcons";
import WindowManager from "./WindowManager";
import { useEffect } from "react";
import { useOsStore } from "@/store/osStore";

export default function Desktop() {
  const { shutdown } = useOsStore();

  // Handle escape to shutdown for quick exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        shutdown();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shutdown]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute inset-0 w-full h-full bg-[#1C1C1E] overflow-hidden flex flex-col font-sans"
    >
      {/* Background Wallpaper */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-[#1C1C1E] to-purple-900/20" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-500/10 blur-[150px] rounded-full" />
      </div>

      {/* OS UI */}
      <div className="relative z-10 flex flex-col h-full w-full">
        <MenuBar />
        
        <div className="flex-1 relative w-full h-full p-4 overflow-hidden">
          <DesktopIcons />
          <WindowManager />
        </div>
        
        <Dock />
      </div>
    </motion.div>
  );
}
