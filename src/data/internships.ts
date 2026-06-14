import type { IconType } from "react-icons";
import { SiReact, SiTailwindcss, SiFramer, SiVite } from "react-icons/si";
export interface InternshipTask {
  id: string;
  title: string;
  description: string;
  codeUrl: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  tasks: InternshipTask[];
  technologies: { name: string; icon: IconType; color: string }[];
  offerLetterUrl: string;
  certificateUrl: string;
}

export const kodbudInternship: Internship = {
  id: "kodbud",
  company: "KodBud Solutions",
  role: "Frontend Development Intern",
  duration: "4 Weeks",
  description:
    "Completed a 4-week internship at KodBud Solutions, working on real-world web development tasks and delivering a professional portfolio website.",
  tasks: [
    {
      id: "task-1",
      title: "Project Setup & Architecture",
      description:
        "Initialized the portfolio project with React.js, Vite, and configured the folder structure for scalable development.",
      codeUrl: "https://github.com/codewithayush-04/task1",
    },
    {
      id: "task-2",
      title: "UI Components & Layout",
      description:
        "Built reusable UI components, responsive layouts, and section-based page structure with clean design patterns.",
      codeUrl: "https://github.com/codewithayush-04/task-2-",
    },
    {
      id: "task-3",
      title: "Animations & Interactivity",
      description:
        "Implemented Framer Motion animations, hover effects, and interactive elements for a polished user experience.",
      codeUrl: "https://github.com/codewithayush-04/task-3",
    },
    {
      id: "task-4",
      title: "Final Portfolio Delivery",
      description:
        "Completed the full portfolio website with Tailwind CSS styling, tested responsiveness, and delivered the final project.",
      codeUrl: "https://github.com/codewithayush-04/task4",
    },
  ],
  technologies: [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Vite", icon: SiVite, color: "#646CFF" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
  ],
  offerLetterUrl: "/offer-letter.pdf",
  certificateUrl: "/certificate.pdf",
};
