import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { SiReact, SiTailwindcss, SiFramer, SiVite } from "react-icons/si";
import { siteConfig } from "../../config/site";

const timelineItems = [
  {
    title: "Overview",
    content: "4-week internship at KodBud Solutions on real-world web development projects.",
  },
  {
    title: "Skills Learned",
    content: "React architecture, responsive design, Git workflows, and modern CSS.",
  },
  {
    title: "Technologies",
    content: "React.js, Vite, Tailwind CSS, Framer Motion",
    icons: [SiReact, SiVite, SiTailwindcss, SiFramer],
  },
  {
    title: "Outcome",
    content: "Delivered a professional portfolio website and earned a completion certificate.",
  },
];

interface InternshipProjectsProps {
  compact?: boolean;
}

export default function InternshipProjects({ compact: _compact }: InternshipProjectsProps) {
  return (
    <div className="space-y-4">
      {timelineItems.map((item) => (
        <div key={item.title} className="card flex gap-4">
          <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <h4 className="text-sm font-semibold">{item.title}</h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.content}</p>
            {item.icons && (
              <div className="mt-2 flex gap-2">
                {item.icons.map((Icon, j) => (
                  <Icon key={j} className="h-4 w-4 text-slate-500" />
                ))}
              </div>
            )}
          </div>
        </div>
      ))}

      <a
        href={siteConfig.kodbud.certificateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary inline-flex mt-2"
      >
        <FaExternalLinkAlt className="h-3.5 w-3.5" />
        View Certificate
      </a>
    </div>
  );
}
