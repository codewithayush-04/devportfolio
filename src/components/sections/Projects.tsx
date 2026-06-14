import { FaGithub } from "react-icons/fa";
import { projects } from "../../data/projects";

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <article className="group">
      <div className="overflow-hidden rounded-[20px] bg-[#12121a]">
        <img
          src={project.image}
          alt={project.title}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <h3 className="mt-4 text-base font-semibold text-white">{project.title}</h3>
      <p className="mt-1 text-sm text-slate-400">{project.category}</p>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-yellow-400"
        >
          <FaGithub className="h-4 w-4" />
          View Code
        </a>
      )}
    </article>
  );
}

interface ProjectsProps {
  compact?: boolean;
}

export default function Projects({ compact: _compact }: ProjectsProps) {
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
