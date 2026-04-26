"use client";

import { useState, useEffect } from "react";
import { Wifi, Battery, Search, Apple } from "lucide-react";
import { useOsStore } from "@/store/osStore";
import { portfolioData } from "@/data/mockData";

export default function MenuBar() {
  const { apps, activeAppId } = useOsStore();
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const activeApp = apps.find(a => a.id === activeAppId);
  const activeTitle = activeApp ? activeApp.title : "Finder";

  return (
    <div className="h-7 w-full glass-panel border-b border-white/10 flex items-center justify-between px-4 text-xs font-medium text-white/90 select-none z-50">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 cursor-default hover:text-white">
          <Apple className="w-4 h-4" />
        </div>
        <div className="font-bold cursor-default hover:text-white">{activeTitle}</div>
        <div className="hidden sm:flex gap-4 text-white/70">
          <span className="hover:text-white cursor-default">File</span>
          <span className="hover:text-white cursor-default">Edit</span>
          <span className="hover:text-white cursor-default">View</span>
          <span className="hover:text-white cursor-default">Go</span>
          <span className="hover:text-white cursor-default">Window</span>
          <span className="hover:text-white cursor-default">Help</span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-white/80">
        <div className="hidden sm:flex items-center gap-4">
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
          <Search className="w-3.5 h-3.5" />
        </div>
        <span className="font-mono cursor-default">{time}</span>
      </div>
    </div>
  );
}
