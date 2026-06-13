export const siteConfig = {
  name: "Ayush Gupta",
  title: "Ayush Gupta | Frontend Developer & Software Engineer",
  description:
    "Portfolio of Ayush Gupta — Frontend Developer, React Developer, and Problem Solver building modern, responsive web applications.",
  email: "your-email@example.com",
  phone: "+91 9876543210",
  location: "India",
  resumeUrl: "/resume.pdf",
  githubUsername: "ayushgupta",
  social: {
    github: "https://github.com/ayushgupta",
    linkedin: "https://linkedin.com/in/ayushgupta",
    email: "mailto:your-email@example.com",
    leetcode: "https://leetcode.com/ayushgupta",
    hackerrank: "https://hackerrank.com/ayushgupta",
    twitter: "https://twitter.com/ayushgupta",
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "your_service_id",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "your_template_id",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key",
  },
  analyticsId: import.meta.env.VITE_GA_ID || "",
} as const;

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/experience", label: "Experience" },
  { path: "/contact", label: "Contact" },
] as const;

export const homeSections = [
  {
    path: "/about",
    label: "About",
    description: "Background, education, and career goals",
  },
  {
    path: "/skills",
    label: "Skills",
    description: "Languages, frameworks, and tools I use",
  },
  {
    path: "/projects",
    label: "Projects",
    description: "Featured work and internship projects",
  },
  {
    path: "/experience",
    label: "Experience",
    description: "Certifications, GitHub, and services",
  },
  {
    path: "/contact",
    label: "Contact",
    description: "Get in touch for collaborations",
  },
] as const;
