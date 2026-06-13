import type { IconType } from "react-icons";
import { SiReact, SiTailwindcss, SiFramer, SiVite, SiHtml5, SiCss, SiJavascript } from "react-icons/si";

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  project: string;
  description: string;
  highlights: string[];
  technologies: { name: string; icon: IconType }[];
  certificateUrl?: string;
}

export const internships: Internship[] = [
  {
    id: "0001-cars",
    company: "0001 Cars",
    role: "Web Development Intern",
    duration: "Project Based",
    project: "0001 Cars Website",
    description:
      "Built and maintained a modern automotive platform for 0001 Cars with responsive layouts, vehicle listings, and a clean user interface for customers browsing cars online.",
    highlights: [
      "Designed responsive pages for vehicle showcase and business branding",
      "Implemented interactive UI components with HTML, CSS, and JavaScript",
      "Focused on usability, layout structure, and mobile-friendly design",
    ],
    technologies: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    id: "aman-global",
    company: "Aman Global Enterprises",
    role: "Web Development Intern",
    duration: "Internship",
    project: "Business Website Development",
    description:
      "Worked with Aman Global Enterprises to develop a professional business website showcasing company services, corporate identity, and client-facing information.",
    highlights: [
      "Contributed to corporate website layout and frontend development",
      "Improved page structure, navigation, and visual presentation",
      "Gained experience working on real client-oriented business requirements",
    ],
    technologies: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React.js", icon: SiReact },
    ],
  },
  {
    id: "kodbud",
    company: "KodBud Solutions",
    role: "Frontend Development Intern",
    duration: "4 Weeks",
    project: "Professional Portfolio Website",
    description:
      "Completed a 4-week internship at KodBud Solutions building a modern portfolio website with React, animations, and production-ready UI practices.",
    highlights: [
      "Developed a full portfolio website with React.js and modern tooling",
      "Applied responsive design, component architecture, and Git workflows",
      "Delivered the project successfully and received an internship certificate",
    ],
    technologies: [
      { name: "React.js", icon: SiReact },
      { name: "Vite", icon: SiVite },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
    ],
    certificateUrl: "#",
  },
];
