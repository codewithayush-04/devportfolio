import { FaBriefcase, FaExternalLinkAlt } from "react-icons/fa";
import { internships } from "../../data/internships";

interface InternshipExperienceProps {
  compact?: boolean;
}

export default function InternshipExperience({ compact: _compact }: InternshipExperienceProps) {
  return (
    <div className="space-y-6">
      {internships.map((item) => (
        <article key={item.id} className="card">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/40">
                <FaBriefcase className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.company}</h3>
                <p className="text-sm text-slate-500">{item.role} · {item.duration}</p>
              </div>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {item.project}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {item.description}
          </p>

          <ul className="mt-4 space-y-2">
            {item.highlights.map((point) => (
              <li
                key={point}
                className="flex gap-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {item.technologies.map(({ name, icon: Icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                <Icon className="h-3.5 w-3.5" />
                {name}
              </span>
            ))}
          </div>

          {item.certificateUrl && (
            <a
              href={item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-4 inline-flex"
            >
              <FaExternalLinkAlt className="h-3.5 w-3.5" />
              View Certificate
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
