export const siteConfig = {
  name: "Ayush Gupta",
  title: "Ayush Gupta | Frontend Developer & Software Engineer",
  description:
    "Portfolio of Ayush Gupta — Frontend Developer, React Developer, and Problem Solver building modern, responsive web applications.",
  email: "ayushkumargupta0441@gmail.com",
  phone: "+91 9876543210",
  location: "India",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpg",
  githubUsername: "codewithayush-04",
  social: {
    github: "https://github.com/codewithayush-04",
    linkedin: "https://www.linkedin.com/in/ayush-gupta-363a45325",
    email: "mailto:ayushkumargupta0441@gmail.com",
    leetcode: "https://leetcode.com/u/AYUSH_KUMAR011/",
    hackerrank: "https://hackerrank.com/ayushgupta",
    twitter: "https://twitter.com/ayushgupta",
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "your_service_id",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "your_template_id",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key",
  },
  analyticsId: import.meta.env.VITE_GA_ID || "",
  kodbud: {
    offerLetterUrl: "/offer-letter.pdf",
    certificateUrl: "/certificate.pdf",
  },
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
  { path: "/about", label: "About", description: "Background, education, and career goals" },
  { path: "/skills", label: "Skills", description: "Languages, frameworks, and tools I use" },
  { path: "/projects", label: "Projects", description: "0001 Cars and Aman Global Enterprises websites" },
  { path: "/experience", label: "Experience", description: "KodBud Solutions internship projects" },
  { path: "/contact", label: "Contact", description: "Get in touch for collaborations" },
] as const;
