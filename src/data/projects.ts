export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "0001-cars",
    title: "0001 Cars Website",
    category: "Web development",
    description:
      "Modern automotive platform for 0001 Cars featuring vehicle listings, responsive layouts, and a clean interface for customers browsing cars online.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&h=675&fit=crop&q=80",
    githubUrl: "https://github.com/codewithayush-04/0001.in",
    liveUrl: "#",
  },
  {
    id: "aman-global",
    title: "Aman Global Enterprises Website",
    category: "Web development",
    description:
      "Professional business website for Aman Global Enterprises showcasing company services, corporate identity, and client-facing information.",
    tech: ["HTML", "CSS", "JavaScript", "React.js"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=675&fit=crop&q=80",
    githubUrl: "https://github.com/codewithayush-04/amanglobalenterprises",
    liveUrl: "#",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    category: "Web development",
    description:
      "Personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion during the KodBud Solutions internship.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    image: "/profile.jpg",
    githubUrl: "https://github.com/codewithayush-04/portfoliodev",
    liveUrl: "#",
  },
];
