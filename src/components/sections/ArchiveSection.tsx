"use client";

import { motion } from "framer-motion";
import { Power } from "lucide-react";
import { useOsStore } from "@/store/osStore";

export default function ArchiveSection() {
  const { startBoot } = useOsStore();

  return (
    <section className="min-h-[80vh] w-full flex flex-col items-center justify-center py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 space-y-12"
      >
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-zinc-300">Project Archive</h2>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            To view complete project histories and system files, please boot the interactive environment.
          </p>
        </div>

        <motion.button
          onClick={startBoot}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(10, 132, 255, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="relative group w-24 h-24 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center mx-auto shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Power className="w-8 h-8 text-zinc-400 group-hover:text-blue-400 transition-colors duration-300 relative z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>

        <p className="text-xs text-zinc-600 uppercase tracking-widest font-mono mt-8">
          Turn on Workspace
        </p>
      </motion.div>
    </section>
  );
}
