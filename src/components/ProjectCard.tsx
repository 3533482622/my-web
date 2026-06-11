import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Tailwind 需完整类名出现在源码中，动态拼接会被 purge 掉 */
const GRADIENT_CLASSES = {
  indigo: "from-indigo-500 to-purple-500",
  orange: "from-orange-500 to-pink-500",
  emerald: "from-emerald-500 to-teal-500"
} as const;

type GradientKey = keyof typeof GRADIENT_CLASSES;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const iconText = project.icon ?? project.name.slice(0, 1).toUpperCase();
  const gradientKey = (project.gradient ?? "indigo") as GradientKey;
  const gradientClass = GRADIENT_CLASSES[gradientKey] ?? GRADIENT_CLASSES.indigo;
  const staggerClass = `stagger-${Math.min(index + 1, 6)}`;
  const isWorker = project.kind === "worker" || !project.url;

  return (
    <article
      className={`project-card animate-fade-in-up ${staggerClass} flex h-full min-h-[280px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-glow`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradientClass} text-lg font-bold text-white shadow-sm`}
        >
          {iconText}
        </div>
        {isWorker ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
            Worker
          </span>
        ) : null}
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {tag}
          </span>
        ))}
      </div>

      {isWorker ? (
        <div className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-600 ring-1 ring-slate-200">
          后台服务 · 持续运行中
        </div>
      ) : (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={`mt-5 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r ${gradientClass} px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:brightness-105`}
        >
          访问项目
        </a>
      )}
    </article>
  );
}
