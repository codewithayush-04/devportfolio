export type CertCategory = "programming" | "web" | "internship" | "workshops";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertCategory;
  image: string;
  verifyUrl?: string;
  downloadUrl?: string;
}

export const certCategories: { id: CertCategory; label: string }[] = [
  { id: "programming", label: "Programming" },
  { id: "web", label: "Web Development" },
  { id: "internship", label: "Internship Certificates" },
  { id: "workshops", label: "Technical Workshops" },
];

export const certifications: Certification[] = [
  {
    id: "c-programming",
    title: "C Programming Fundamentals",
    issuer: "Online Platform",
    date: "2024",
    category: "programming",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80",
    verifyUrl: "#",
    downloadUrl: "#",
  },
  {
    id: "web-dev",
    title: "Web Development Bootcamp",
    issuer: "Online Platform",
    date: "2024",
    category: "web",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    verifyUrl: "#",
    downloadUrl: "#",
  },
  {
    id: "kodbud-internship",
    title: "KodBud Solutions Internship",
    issuer: "KodBud Solutions",
    date: "2025",
    category: "internship",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    verifyUrl: "#",
    downloadUrl: "#",
  },
  {
    id: "react-workshop",
    title: "React.js Workshop",
    issuer: "Tech Community",
    date: "2025",
    category: "workshops",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    verifyUrl: "#",
    downloadUrl: "#",
  },
];
