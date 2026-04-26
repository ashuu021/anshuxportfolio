"use client";

import { useState } from "react";
import { Folder, FileText, ChevronRight, HardDrive } from "lucide-react";
import { portfolioData } from "@/data/mockData";
import { useOsStore } from "@/store/osStore";

export default function FinderApp() {
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const { openApp } = useOsStore();

  // Helper to resolve current directory
  let currentDir: Record<string, any> = portfolioData.fileSystem;
  for (const p of currentPath) {
    if (currentDir[p] && currentDir[p].type === "folder") {
      currentDir = currentDir[p].children || {};
    }
  }

  const handleItemClick = (key: string, item: { type: string }) => {
    if (item.type === "folder") {
      setCurrentPath([...currentPath, key]);
    } else {
      if (key === "readme.md") openApp("readme_file", "readme", "readme.md");
      if (key === "resume.pdf") openApp("resume", "pdf", "Resume");
    }
  };

  return (
    <div className="flex h-full w-full bg-[#1C1C1E] text-zinc-300">
      {/* Sidebar */}
      <div className="w-48 bg-zinc-900/50 border-r border-white/5 p-4 flex flex-col gap-6 text-sm">
        <div>
          <div className="text-xs text-zinc-500 font-medium mb-2 px-2">Favorites</div>
          <div className="flex flex-col gap-1">
            <button 
              onClick={() => setCurrentPath([])}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/10 w-full text-left"
            >
              <HardDrive className="w-4 h-4 text-zinc-400" />
              <span>Root</span>
            </button>
            <button 
              onClick={() => setCurrentPath(["projects"])}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/10 w-full text-left"
            >
              <Folder className="w-4 h-4 text-blue-400" />
              <span>Projects</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4 bg-zinc-900/30">
          <div className="flex gap-1 text-zinc-500">
            <button 
              onClick={() => setCurrentPath(currentPath.slice(0, -1))}
              disabled={currentPath.length === 0}
              className="p-1 hover:bg-white/10 rounded disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <button disabled className="p-1 opacity-50 rounded">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="text-sm font-medium">
            {currentPath.length === 0 ? "Root" : currentPath[currentPath.length - 1]}
          </div>
        </div>

        {/* File Grid */}
        <div className="p-4 flex flex-wrap gap-4 content-start">
          {Object.entries(currentDir).map(([key, item]) => (
            <div 
              key={key} 
              onDoubleClick={() => handleItemClick(key, item)}
              className="flex flex-col items-center gap-2 w-24 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group"
            >
              {item.type === "folder" ? (
                <Folder className="w-12 h-12 text-blue-400 drop-shadow-md group-hover:scale-105 transition-transform" />
              ) : (
                <FileText className="w-12 h-12 text-zinc-200 drop-shadow-md group-hover:scale-105 transition-transform" />
              )}
              <span className="text-xs text-center line-clamp-2 break-all">{key}</span>
            </div>
          ))}
          {Object.keys(currentDir).length === 0 && (
            <div className="text-zinc-500 text-sm mt-10 w-full text-center">Folder is empty</div>
          )}
        </div>
      </div>
    </div>
  );
}
