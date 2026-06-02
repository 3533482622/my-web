export function Footer() {
  return (
    <footer className="stagger-6 animate-fade-in-up mt-16 border-t border-slate-200 pt-6 text-sm text-slate-500 opacity-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} 欧尼酱. Built with Next.js and deployed on Railway.</p>
        <a
          href="https://github.com/3533482622"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 transition hover:text-indigo-600"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.73.5 12.17c0 5.16 3.29 9.54 7.85 11.08.57.11.78-.25.78-.55 0-.27-.01-.99-.02-1.94-3.19.71-3.86-1.57-3.86-1.57-.52-1.35-1.28-1.71-1.28-1.71-1.04-.72.08-.7.08-.7 1.15.08 1.75 1.2 1.75 1.2 1.02 1.77 2.68 1.26 3.33.96.1-.75.4-1.26.72-1.55-2.55-.29-5.23-1.3-5.23-5.78 0-1.28.45-2.33 1.18-3.15-.12-.29-.51-1.46.11-3.04 0 0 .97-.32 3.18 1.2a10.9 10.9 0 0 1 5.8 0c2.2-1.52 3.17-1.2 3.17-1.2.62 1.58.23 2.75.11 3.04.73.82 1.18 1.87 1.18 3.15 0 4.49-2.68 5.49-5.24 5.77.41.36.78 1.08.78 2.19 0 1.58-.01 2.85-.01 3.23 0 .3.2.67.79.55 4.55-1.54 7.84-5.92 7.84-11.08C23.5 5.73 18.35.5 12 .5Z" />
          </svg>
          GitHub
        </a>
      </div>
    </footer>
  );
}
