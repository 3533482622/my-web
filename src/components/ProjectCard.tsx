import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const iconText = project.icon ?? project.name.slice(0, 1).toUpperCase();
  const gradientClass = project.gradient ?? "from-indigo-500 to-purple-500";
  const staggerClass = `stagger-${Math.min(index + 1, 6)}`;

  return (
    <article
      className={`project-card animate-fade-in-up ${staggerClass} flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 opacity-0 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-glow`}
    >
      <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradientClass} text-lg font-bold text-white`}>
        {iconText}
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className={`mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r ${gradientClass} bg-[length:200%_100%] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-[position:100%_0]`}
      >
        访问项目
      </a>
    </article>
  );
}
