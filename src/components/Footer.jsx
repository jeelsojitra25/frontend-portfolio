export default function Footer() {
  return (
    <footer className="border-t border-slate-900/80 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Jeel Sojitra. All rights reserved.</p>
        <div className="flex gap-5">
          <a
            href="https://github.com/jeelsojitra"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-accent-cyan"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jeelsojitra"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-accent-cyan"
          >
            LinkedIn
          </a>
          <a href="mailto:jeelsojitra@example.com" className="transition hover:text-accent-cyan">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
