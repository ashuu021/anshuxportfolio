"use client";

import { useState } from "react";
import { portfolioData } from "@/data/mockData";
import { Mail, Search, Paperclip } from "lucide-react";

export default function EmailApp() {
  const [selectedEmail, setSelectedEmail] = useState(portfolioData.testimonials[0]);

  return (
    <div className="flex h-full w-full bg-[#1C1C1E] text-zinc-300">
      {/* Sidebar - Inbox List */}
      <div className="w-1/3 bg-zinc-900/50 border-r border-white/5 flex flex-col">
        <div className="p-4 border-b border-white/5 flex items-center gap-2">
          <Mail className="w-5 h-5 text-sky-400" />
          <span className="font-semibold">Inbox</span>
        </div>
        <div className="p-2 border-b border-white/5">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-black/20 border border-white/10 rounded-md py-1 pl-8 pr-2 text-sm outline-none focus:border-sky-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {portfolioData.testimonials.map((email) => (
            <div 
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${
                selectedEmail.id === email.id ? "bg-sky-500/20 border-l-2 border-l-sky-500" : "hover:bg-white/5 border-l-2 border-l-transparent"
              }`}
            >
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-medium text-sm text-zinc-200">{email.sender}</span>
                <span className="text-[10px] text-zinc-500">10:42 AM</span>
              </div>
              <div className="text-xs font-medium text-zinc-300 truncate mb-1">{email.subject}</div>
              <div className="text-[11px] text-zinc-500 line-clamp-2">{email.preview}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Area - Email Content */}
      <div className="flex-1 flex flex-col bg-[#1C1C1E]">
        {selectedEmail ? (
          <>
            <div className="p-6 border-b border-white/5">
              <h2 className="text-xl font-medium text-white mb-4">{selectedEmail.subject}</h2>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                  {selectedEmail.sender.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-sm">{selectedEmail.sender}</div>
                  <div className="text-xs text-zinc-500">To: anshu@example.com</div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">
              {selectedEmail.content}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            Select a message to read
          </div>
        )}
      </div>
    </div>
  );
}
