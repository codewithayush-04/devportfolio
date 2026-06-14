import { FaBriefcase, FaCode, FaExternalLinkAlt, FaFileAlt } from "react-icons/fa";
import { kodbudInternship } from "../../data/internships";
import { siteConfig } from "../../config/site";

interface InternshipExperienceProps {
  compact?: boolean;
}

export default function InternshipExperience({ compact: _compact }: InternshipExperienceProps) {
  const item = kodbudInternship;

  return (
    <article className="card">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/10">
          <FaBriefcase className="h-5 w-5 text-yellow-400" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{item.company}</h3>
          <p className="text-sm text-slate-400">
            {item.role} · {item.duration}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-400">{item.description}</p>

      <div className="mt-6">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow-400">
          4 Task Projects
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {item.tasks.map((task, i) => (
            <div
              key={task.id}
              className="rounded-xl border border-[#1e1e2e] bg-[#0a0a0f] p-4"
            >
              <span className="text-xs font-bold text-yellow-400">Task {i + 1}</span>
              <h5 className="mt-1 text-sm font-semibold text-white">{task.title}</h5>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{task.description}</p>
              <a
                href={task.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#2a2a3a] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-yellow-400/40 hover:text-yellow-400"
              >
                <FaCode className="h-3 w-3" />
                View Code
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.technologies.map(({ name, icon: Icon, color }) => (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2a3a] px-2.5 py-1 text-xs text-slate-400"
          >
            <Icon className="h-3.5 w-3.5" style={{ color }} />
            {name}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={siteConfig.kodbud.offerLetterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <FaFileAlt className="h-4 w-4" />
          View Offer Letter
        </a>
        <a
          href={siteConfig.kodbud.certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <FaExternalLinkAlt className="h-4 w-4" />
          Certification
        </a>
      </div>
    </article>
  );
}
