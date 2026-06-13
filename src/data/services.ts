import type { IconType } from "react-icons";
import {
  FaCode,
  FaLaptopCode,
  FaReact,
  FaUserTie,
  FaBuilding,
  FaTools,
  FaRocket,
} from "react-icons/fa";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export const services: Service[] = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Custom websites built with modern technologies, optimized for performance and user experience.",
    icon: FaCode,
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Pixel-perfect, responsive interfaces using HTML, CSS, JavaScript, and modern frameworks.",
    icon: FaLaptopCode,
  },
  {
    id: "react",
    title: "React.js Development",
    description: "Dynamic single-page applications with React, featuring smooth interactions and clean architecture.",
    icon: FaReact,
  },
  {
    id: "portfolio",
    title: "Portfolio Website Development",
    description: "Professional portfolio websites that showcase your skills, projects, and personal brand.",
    icon: FaUserTie,
  },
  {
    id: "business",
    title: "Business Website Development",
    description: "Corporate and business websites designed to establish credibility and drive engagement.",
    icon: FaBuilding,
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    description: "Ongoing support, updates, bug fixes, and performance optimization for existing websites.",
    icon: FaTools,
  },
  {
    id: "landing",
    title: "Landing Page Development",
    description: "High-converting landing pages with compelling design and clear calls to action.",
    icon: FaRocket,
  },
];
