import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiFramer,
  SiTypescript,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiGithub,
  SiPostman,
  SiNpm,
  SiFigma,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { FaCode } from "react-icons/fa6";

export type SkillCategory = "languages" | "frontend" | "backend" | "database" | "tools";

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export const skillCategories: { id: SkillCategory; label: string }[] = [
  { id: "languages", label: "Programming Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" },
];

export const skills: Record<SkillCategory, Skill[]> = {
  languages: [
    { name: "C", icon: FaCode, color: "#6CACE4" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "Java", icon: DiJava, color: "#ED8B00" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  ],
  frontend: [
    { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS3", icon: SiCss, color: "#1572B6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
    { name: "Vite", icon: SiVite, color: "#646CFF" },
  ],
  backend: [
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  ],
  database: [
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  ],
  tools: [
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    { name: "VS Code", icon: VscVscode, color: "#007ACC" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    { name: "npm", icon: SiNpm, color: "#CB3837" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  ],
};
