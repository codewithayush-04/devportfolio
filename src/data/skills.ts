import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { FaCode } from "react-icons/fa6";

export type SkillCategory = "languages" | "frontend" | "backend" | "database" | "tools";

export interface Skill {
  name: string;
  icon: IconType;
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
    { name: "C", icon: FaCode },
    { name: "C++", icon: SiCplusplus },
    { name: "Java", icon: DiJava },
    { name: "JavaScript", icon: SiJavascript },
  ],
  frontend: [
    { name: "HTML5", icon: SiHtml5 },
    { name: "CSS3", icon: SiCss },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "React.js", icon: SiReact },
  ],
  backend: [
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
  ],
  database: [
    { name: "MySQL", icon: SiMysql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Supabase", icon: SiSupabase },
  ],
  tools: [
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "VS Code", icon: VscVscode },
    { name: "Postman", icon: SiPostman },
  ],
};
