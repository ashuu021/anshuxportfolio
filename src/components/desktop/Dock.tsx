"use client";

import { motion } from "framer-motion";
import { Folder, Terminal as TerminalIcon, FileText, Code2, Mail, Layers, User } from "lucide-react";
import { useOsStore, AppType } from "@/store/osStore";
import { cn } from "@/utils/cn";

export default function Dock() {
  const { apps, openApp, activeAppId } = useOsStore();

  const dockItems: { id: string; type: AppType; title: string; icon: React.ElementType; color: string }[] = [
    { id: "finder", type: "finder", title: "Finder", icon: Folder, color: "text-blue-400 bg-blue-400/10" },
    { id: "terminal", type: "terminal", title: "Terminal", icon: TerminalIcon, color: "text-zinc-300 bg-zinc-800" },
    { id: "projects", type: "projects", title: "Projects", icon: Layers, color: "text-purple-400 bg-purple-400/10" },
    { id: "techstack", type: "techstack", title: "Tech Stack", icon: Code2, color: "text-emerald-400 bg-emerald-400/10" },
    { id: "readme", type: "readme", title: "About", icon: User, color: "text-orange-400 bg-orange-400/10" },
    { id: "email", type: "email", title: "Mail", icon: Mail, color: "text-sky-400 bg-sky-400/10" },
    { id: "resume", type: "pdf", title: "Resume", icon: FileText, color: "text-red-400 bg-red-400/10" },
  ];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="glass-panel px-3 py-2 rounded-2xl flex items-end gap-2 border-white/20">
        {dockItems.map((item) => {
          const isOpen = apps.some((a) => a.id === item.id && !a.isMinimized);
          const isActive = activeAppId === item.id;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              onClick={() => openApp(item.id, item.type, item.title)}
              whileHover={{ scale: 1.2, y: -10 }}
              whileTap={{ scale: 0.95 }}
              className="relative group flex flex-col items-center justify-end w-12 h-12 transition-all"
            >
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800/80 text-white text-[10px] px-2 py-1 rounded-md whitespace-nowrap pointer-events-none">
                {item.title}
              </div>
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-lg border border-white/10", item.color)}>
                <Icon className="w-6 h-6" />
              </div>
              {/* Dot indicator for open apps */}
              <div className={cn("w-1 h-1 rounded-full mt-1 absolute -bottom-1", isOpen ? "bg-white/70" : "bg-transparent")} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
