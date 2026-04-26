"use client";

import { portfolioData } from "@/data/mockData";
import { Code2, Server, Wrench, Layers } from "lucide-react";

export default function TechStackApp() {
  const categories = [
    { title: "Frontend", icon: Layers, data: portfolioData.techStack.Frontend, color: "text-blue-400" },
    { title: "Backend", icon: Server, data: portfolioData.techStack.Backend, color: "text-green-400" },
    { title: "Tools", icon: Wrench, data: portfolioData.techStack.Tools, color: "text-orange-400" },
  ];

  return (
    <div className="h-full w-full bg-[#1C1C1E] text-zinc-200 p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
          <Code2 className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold">System Capabilities</h2>
          <p className="text-xs text-zinc-500">Technologies and tools in current configuration</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="bg-zinc-800/40 border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Icon className={`w-5 h-5 ${cat.color}`} />
                <h3 className="font-medium text-white">{cat.title}</h3>
              </div>
              <div className="flex flex-col gap-2">
                {cat.data.map((tech) => (
                  <div key={tech} className="flex items-center gap-3 bg-black/20 px-3 py-2 rounded-lg border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm text-zinc-300">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
