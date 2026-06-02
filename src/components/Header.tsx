export function Header() {
  return (
    <header className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Personal Homepage</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">欧尼酱 · 项目展示</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
        这里记录我在 Railway 上部署的一些项目，包含项目简介、功能说明和在线访问地址，后续会持续更新。
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {["Next.js", "TypeScript", "Tailwind CSS", "Railway"].map((tech) => (
          <span key={tech} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">
            {tech}
          </span>
        ))}
      </div>
    </header>
  );
}
