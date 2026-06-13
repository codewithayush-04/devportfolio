import { useState } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects, projectFilters, type ProjectCategory } from "../../data/projects";
import { cn } from "../../utils/helpers";

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <article className="card-hover overflow-hidden p-0">
      <div className="h-40 overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {(project.liveUrl || project.primaryButton) && (
            <a
              href={project.primaryButton?.url || project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2 text-xs"
            >
              <FaExternalLinkAlt className="h-3 w-3" />
              {project.primaryButton?.label || "Live Demo"}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-2 text-xs"
            >
              <FaGithub className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

interface ProjectsProps {
  compact?: boolean;
}

export default function Projects({ compact: _compact }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
              filter === f.id
                ? "bg-primary text-white"
                : "border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
