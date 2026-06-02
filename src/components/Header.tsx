export function Header() {
  return (
    <header className="animate-float rounded-3xl border border-white/30 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-[length:200%_200%] p-8 text-white shadow-xl animate-gradient sm:p-10">
      <p className="animate-fade-in-up text-sm font-semibold uppercase tracking-[0.24em] text-white/90 stagger-1">Personal Homepage</p>
      <h1 className="stagger-2 animate-fade-in-up mt-4 text-3xl font-bold drop-shadow-md sm:text-5xl">欧尼酱 · 项目展示</h1>
      <p className="stagger-3 animate-fade-in-up mt-4 max-w-2xl text-base leading-7 text-white/90">
        这里记录我在 Railway 上部署的一些项目，包含项目简介、功能说明和在线访问地址，后续会持续更新。
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {["Next.js", "TypeScript", "Tailwind CSS", "Railway"].map((tech) => (
          <span
            key={tech}
            className="animate-fade-in-up rounded-full border border-white/30 bg-white/20 px-3 py-1 text-sm text-white backdrop-blur-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </header>
  );
}
