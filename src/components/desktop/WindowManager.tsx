"use client";

import { useOsStore } from "@/store/osStore";
import Window from "./Window";

// Apps imports
import FinderApp from "./apps/FinderApp";
import TerminalApp from "./apps/TerminalApp";
import ProjectsApp from "./apps/ProjectsApp";
import EmailApp from "./apps/EmailApp";
import PdfApp from "./apps/PdfApp";
import TechStackApp from "./apps/TechStackApp";
import ReadmeApp from "./apps/ReadmeApp";

export default function WindowManager() {
  const { apps } = useOsStore();

  const renderAppContent = (type: string) => {
    switch (type) {
      case "finder": return <FinderApp />;
      case "terminal": return <TerminalApp />;
      case "projects": return <ProjectsApp />;
      case "email": return <EmailApp />;
      case "pdf": return <PdfApp />;
      case "techstack": return <TechStackApp />;
      case "readme": return <ReadmeApp />;
      default: return <div className="p-4 text-white">App not found</div>;
    }
  };

  return (
    <>
      {apps.map((app) => (
        <Window key={app.id} app={app}>
          {renderAppContent(app.type)}
        </Window>
      ))}
    </>
  );
}
