"use client";

import { portfolioData } from "@/data/mockData";
import { Folder, ArrowRight } from "lucide-react";

export default function ProjectsApp() {
  return (
    <div className="h-full w-full bg-[#1C1C1E] text-zinc-200 p-6 overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
        <Folder className="w-8 h-8 text-purple-400" />
        Project Archive
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.projects.map((project) => (
          <div key={project.id} className="bg-zinc-800/50 border border-white/5 p-6 rounded-xl hover:bg-zinc-800 transition-colors group">
            <h3 className="text-xl font-medium mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
            <p className="text-sm text-zinc-400 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span key={tech} className="text-xs bg-white/5 px-2 py-1 rounded text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
            >
              View Project <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
