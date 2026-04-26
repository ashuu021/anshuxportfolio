"use client";

import { Download, ZoomIn, ZoomOut } from "lucide-react";

export default function PdfApp() {
  return (
    <div className="flex flex-col h-full w-full bg-zinc-900">
      {/* Toolbar */}
      <div className="h-12 bg-zinc-800 border-b border-white/5 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white">
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs text-zinc-400 font-mono w-12 text-center">100%</span>
          <button className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white">
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
        <div className="text-sm font-medium text-zinc-200">resume.pdf</div>
        <div>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-md text-xs font-medium transition-colors">
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
      </div>

      {/* PDF Content Area (Placeholder) */}
      <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-zinc-950">
        <div className="w-full max-w-2xl bg-white shadow-2xl min-h-[800px] p-12 text-black">
          <h1 className="text-4xl font-bold mb-2">Anshu Rathore</h1>
          <p className="text-gray-600 mb-8 border-b pb-4">Full-Stack Developer | anshu@example.com | (555) 123-4567</p>
          
          <h2 className="text-lg font-bold text-gray-800 uppercase mb-4">Experience</h2>
          <div className="mb-6">
            <div className="flex justify-between font-medium">
              <span>Senior Software Engineer at TechCorp</span>
              <span className="text-gray-600">2021 - Present</span>
            </div>
            <ul className="list-disc pl-5 mt-2 text-sm text-gray-700 space-y-1">
              <li>Led a team of 5 developers to rebuild the core platform.</li>
              <li>Improved performance by 40% through code splitting and lazy loading.</li>
              <li>Implemented a new design system using Tailwind CSS.</li>
            </ul>
          </div>

          <h2 className="text-lg font-bold text-gray-800 uppercase mb-4 mt-8">Education</h2>
          <div>
            <div className="flex justify-between font-medium">
              <span>B.S. Computer Science</span>
              <span className="text-gray-600">2017 - 2021</span>
            </div>
            <p className="text-sm text-gray-700 mt-1">University of Technology</p>
          </div>
        </div>
      </div>
    </div>
  );
}
