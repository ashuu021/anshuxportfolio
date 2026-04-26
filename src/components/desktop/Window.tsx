"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useOsStore, AppWindow } from "@/store/osStore";
import { cn } from "@/utils/cn";
import { useState, useRef, useEffect } from "react";

interface WindowProps {
  app: AppWindow;
  children: React.ReactNode;
}

export default function Window({ app, children }: WindowProps) {
  const { closeApp, minimizeApp, toggleMaximizeApp, focusApp, activeAppId } = useOsStore();
  const isActive = activeAppId === app.id;
  
  const windowRef = useRef<HTMLDivElement>(null);

  if (app.isMinimized) return null;

  return (
    <AnimatePresence>
      <motion.div
        drag={!app.isMaximized}
        dragMomentum={false}
        dragElastic={0}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          y: 0,
          ...(app.isMaximized ? { top: 0, left: 0, width: "100%", height: "100%", x: 0 } : { width: 800, height: 500 })
        }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onPointerDown={() => focusApp(app.id)}
        style={{ zIndex: app.zIndex }}
        className={cn(
          "absolute bg-[#1C1C1E]/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden flex flex-col shadow-2xl origin-center",
          isActive ? "shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]" : "shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]",
          !app.isMaximized && "top-10 left-10" // Initial position
        )}
      >
        {/* Title Bar (Draggable) */}
        <div 
          className="h-12 w-full flex items-center justify-between px-4 select-none cursor-default bg-gradient-to-b from-white/5 to-transparent border-b border-white/5"
          onDoubleClick={() => toggleMaximizeApp(app.id)}
        >
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); closeApp(app.id); }}
              className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors"
            />
            <button 
              onClick={(e) => { e.stopPropagation(); minimizeApp(app.id); }}
              className="w-3.5 h-3.5 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors"
            />
            <button 
              onClick={(e) => { e.stopPropagation(); toggleMaximizeApp(app.id); }}
              className="w-3.5 h-3.5 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center transition-colors"
            />
          </div>
          <div className="text-sm font-medium text-white/80">{app.title}</div>
          <div className="w-16" /> {/* Spacer for centering title */}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          {isActive ? (
            children
          ) : (
            <div className="w-full h-full">
              {/* Overlay to block interactions when not active */}
              <div className="absolute inset-0 z-50 bg-black/5" />
              {children}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
