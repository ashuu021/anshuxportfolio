"use client";

import { useState, useRef, useEffect } from "react";
import { portfolioData } from "@/data/mockData";
import { useOsStore } from "@/store/osStore";

export default function TerminalApp() {
  const [history, setHistory] = useState<{ text: string; isCommand: boolean }[]>([
    { text: "Welcome to Portfolio Terminal v1.0.0", isCommand: false },
    { text: "Type 'help' for a list of commands.", isCommand: false },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { openApp } = useOsStore();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    setHistory((prev) => [...prev, { text: `guest@portfolio:~$ ${trimmedCmd}`, isCommand: true }]);

    const args = trimmedCmd.split(" ");
    const mainCmd = args[0].toLowerCase();

    let response = "";

    switch (mainCmd) {
      case "help":
        response = "Available commands:\nhelp - Show this message\nabout - Read about me\nls - List files\nclear - Clear terminal\nopen <app> - Open an app\ncowsay <msg> - Moo";
        break;
      case "about":
        response = portfolioData.about.intro + "\n" + portfolioData.about.philosophy;
        break;
      case "ls":
        response = "readme.md  demo/  projects/  resume.pdf";
        break;
      case "clear":
        setHistory([]);
        return;
      case "cowsay":
        const msg = args.slice(1).join(" ") || "Moo";
        response = `\n < ${msg} >\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||\n`;
        break;
      case "open":
        const appArg = args[1]?.toLowerCase();
        if (appArg === "finder") openApp("finder", "finder", "Finder");
        else if (appArg === "projects") openApp("projects", "projects", "Projects");
        else response = `App not found: ${appArg}`;
        if (!response) response = `Opening ${appArg}...`;
        break;
      default:
        response = `Command not found: ${mainCmd}`;
    }

    if (response) {
      // Split newlines to keep formatting
      response.split("\n").forEach((line) => {
        setHistory((prev) => [...prev, { text: line, isCommand: false }]);
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <div 
      className="h-full w-full bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm p-2 overflow-y-auto"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex flex-col gap-1">
        {history.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap leading-tight">
            {line.text}
          </div>
        ))}
        <div className="flex items-center gap-2">
          <span className="text-green-400">guest@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none border-none text-[#d4d4d4]"
            autoFocus
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
