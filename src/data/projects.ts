export type ProjectCategory = "all" | "web" | "game" | "fullstack";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  primaryButton?: { label: string; url: string };
}

export const projects: Project[] = [
  {
    id: "gram-seva",
    title: "Gram Seva Healthcare",
    description:
      "A healthcare platform designed for rural and semi-urban communities featuring digital health records, doctor dashboards, patient management, medicine tracking, emergency services, and health education.",
    tech: ["React.js", "Node.js", "MongoDB"],
    category: "fullstack",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "amazon-clone",
    title: "Amazon Clone",
    description:
      "Frontend Amazon clone built using HTML, CSS, and JavaScript with responsive design and modern UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "web",
    image: "https://images.unsplash.com/photo-1523474253046-6cf5890b5f77?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "flappy-bird",
    title: "Flappy Bird Game",
    description: "Interactive browser game built using HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "game",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
    primaryButton: { label: "Play Game", url: "#" },
    githubUrl: "#",
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    description:
      "Modern portfolio website showcasing projects, certifications, and technical skills.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    category: "web",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "web", label: "Web" },
  { id: "game", label: "Games" },
];
