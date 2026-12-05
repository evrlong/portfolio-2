export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night-950/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Erik. Built with React, Vite and Tailwind CSS.</p>
        <ul className="flex gap-6">
          <li>
            <a href="https://github.com/evrlong" target="_blank" rel="noopener noreferrer" className="hover:text-lime-400">
              GitHub
            </a>
          </li>
          <li>
            {/* TODO: replace with your real email */}
            <a href="mailto:TODO@example.com" className="hover:text-cyan-glow">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
