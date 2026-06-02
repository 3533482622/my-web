import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <main className="bg-grid mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Header />

      <section className="mt-10">
        <div className="stagger-4 animate-fade-in-up flex items-end justify-between opacity-0">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">我的项目</h2>
            <p className="mt-2 text-sm text-slate-600">每个项目都提供了在线访问链接，点击即可查看。</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}

          <article className="stagger-5 animate-fade-in-up flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-300 bg-white/90 p-6 text-center opacity-0 shadow-sm animate-pulse">
            <p className="text-lg font-semibold text-slate-800">即将添加更多项目</p>
            <p className="mt-2 text-sm text-slate-500">后续新增 Railway 项目时，这里会自动扩展。</p>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
