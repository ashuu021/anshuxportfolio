"use client";

import { motion } from "framer-motion";
import { Folder, FileText } from "lucide-react";
import { useOsStore } from "@/store/osStore";
import { useState } from "react";

export default function DesktopIcons() {
  const { openApp } = useOsStore();
  const [selected, setSelected] = useState<string | null>(null);

  const icons = [
    { id: "projects_folder", type: "projects", title: "Projects", icon: Folder, color: "text-blue-400" },
    { id: "readme_file", type: "readme", title: "readme.md", icon: FileText, color: "text-zinc-200" }
  ];

  return (
    <div className="absolute top-4 right-4 flex flex-col gap-6 items-end">
      {icons.map((item) => {
        const isSelected = selected === item.id;
        const Icon = item.icon;

        return (
          <motion.div
            key={item.id}
            drag
            dragMomentum={false}
            onClick={() => setSelected(item.id)}
            onDoubleClick={() => openApp(item.id, item.type as import("@/store/osStore").AppType, item.title)}
            className={`flex flex-col items-center gap-1 w-20 cursor-pointer p-2 rounded-md transition-colors ${
              isSelected ? "bg-white/20 border border-white/10" : "hover:bg-white/10 border border-transparent"
            }`}
          >
            <Icon className={`w-12 h-12 ${item.color} drop-shadow-lg`} />
            <span className="text-white text-xs font-medium text-center drop-shadow-md bg-black/30 px-1 rounded">
              {item.title}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
