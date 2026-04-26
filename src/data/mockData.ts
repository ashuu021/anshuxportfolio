export const portfolioData = {
  name: "Anshu Rathore",
  subtitle: "Full-Stack Developer & Designer",
  about: {
    intro: "I'm a passionate developer focused on crafting beautiful, interactive digital experiences.",
    philosophy: "Design is not just what it looks like and feels like. Design is how it works.",
    focus: "Currently building highly interactive web interfaces and scalable backends."
  },
  projects: [
    {
      id: "p1",
      title: "Project Alpha",
      description: "A comprehensive SaaS platform built with Next.js and Tailwind.",
      tech: ["React", "Node.js", "PostgreSQL"],
      link: "#"
    },
    {
      id: "p2",
      title: "Project Beta",
      description: "Real-time collaborative workspace with WebSockets.",
      tech: ["Vue", "Socket.io", "MongoDB"],
      link: "#"
    }
  ],
  techStack: {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    Backend: ["Node.js", "Express", "Python", "PostgreSQL"],
    Tools: ["Git", "Docker", "Figma", "Vercel"]
  },
  testimonials: [
    {
      id: "t1",
      sender: "Jane Smith",
      subject: "Great work on the recent project",
      preview: "I just wanted to say that the recent delivery exceeded our expectations...",
      content: "Hi Anshu,\n\nI just wanted to say that the recent delivery exceeded our expectations. The attention to detail and performance optimizations are fantastic.\n\nBest,\nJane"
    },
    {
      id: "t2",
      sender: "Alex Johnson",
      subject: "Recommendation",
      preview: "It was a pleasure working with Anshu on the core infrastructure team...",
      content: "To whom it may concern,\n\nIt was a pleasure working with Anshu on the core infrastructure team. His problem-solving skills and ability to adapt to new technologies made him a valuable asset.\n\nRegards,\nAlex"
    }
  ],
  fileSystem: {
    "readme.md": { type: "file", content: "# Welcome\nThis is my personal portfolio. Feel free to explore!" },
    "demo": {
      type: "folder",
      children: {
        "job.md": { type: "file", content: "Work history goes here." }
      }
    },
    "projects": {
      type: "folder",
      children: {
        "alpha.md": { type: "file", content: "Details about Project Alpha." },
        "beta.md": { type: "file", content: "Details about Project Beta." }
      }
    },
    "resume.pdf": { type: "file", content: "PDF Placeholder" }
  }
};
