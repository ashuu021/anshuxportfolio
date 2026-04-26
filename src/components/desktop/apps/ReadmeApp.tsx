"use client";

import { portfolioData } from "@/data/mockData";
import { FileText, Link as LinkIcon } from "lucide-react";

  const socialLinks = [
    { label: "github.com/ashuu021", url: "https://github.com/ashuu021" },
    { label: "linkedin.com/in/anshu-rathore", url: "https://www.linkedin.com/in/anshu-rathore-298bb8342/" },
    { label: "leetcode.com/u/anshu_o", url: "https://leetcode.com/u/anshu_o/" }
  ];

export default function ReadmeApp() {
  return (
    <div className="h-full w-full bg-white text-zinc-900 overflow-y-auto font-sans">
      <div className="max-w-3xl mx-auto p-8 md:p-12">
        <div className="flex items-center gap-4 mb-8 border-b pb-6">
          <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center border shadow-sm">
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">readme.md</h1>
            <p className="text-zinc-500">Root configuration file</p>
          </div>
        </div>

        <div className="prose prose-zinc max-w-none">
          <p className="text-xl leading-relaxed mb-8">
            Hello! I am <strong className="font-semibold">{portfolioData.name}</strong>, a {portfolioData.subtitle.toLowerCase()}. 
            Welcome to my interactive workspace.
          </p>

          <h2 className="text-2xl font-semibold border-b pb-2 mb-4 mt-12">About Me</h2>
          <p className="mb-4 text-zinc-700 leading-relaxed">
            {portfolioData.about.intro}
          </p>
          <p className="mb-4 text-zinc-700 leading-relaxed">
            {portfolioData.about.philosophy}
          </p>
          <p className="mb-8 text-zinc-700 leading-relaxed">
            {portfolioData.about.focus}
          </p>

          <h2 className="text-2xl font-semibold border-b pb-2 mb-4 mt-12">Links</h2>
          <div className="flex flex-col gap-3">
            {socialLinks.map(link => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-blue-600 hover:text-blue-800 hover:underline w-fit">
                <LinkIcon className="w-5 h-5 text-zinc-700" /> {link.label}
              </a>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t text-sm text-zinc-500 text-center">
            System generated file. Do not delete.
          </div>
        </div>
      </div>
    </div>
  );
}
