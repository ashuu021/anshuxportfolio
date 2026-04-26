"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/mockData";

export default function AboutSection() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <h2 className="text-sm font-mono text-blue-400 uppercase tracking-widest">01 // About Me</h2>
          <p className="text-3xl md:text-4xl font-light leading-snug text-zinc-200">
            {portfolioData.about.intro}
          </p>
          <div className="w-12 h-[1px] bg-zinc-700" />
          <p className="text-zinc-400 leading-relaxed text-lg">
            {portfolioData.about.philosophy}
          </p>
          <p className="text-zinc-400 leading-relaxed text-lg">
            {portfolioData.about.focus}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden glass-panel group"
        >
          {/* Placeholder for an image or visual card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-zinc-800" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border border-zinc-700/50 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full border-t-2 border-blue-500 animate-spin" style={{ animationDuration: '3s' }} />
              <span className="text-xs text-zinc-500 uppercase tracking-widest">System</span>
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6">
            <div className="h-[1px] w-full bg-gradient-to-r from-zinc-700 to-transparent mb-4" />
            <p className="text-xs text-zinc-500 font-mono">Initializing components...</p>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
