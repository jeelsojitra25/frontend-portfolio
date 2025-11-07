import { useState } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
];

const linkClasses =
  'cursor-pointer px-3 py-2 text-sm font-semibold text-gray-300 transition hover:text-accent-cyan';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen(prev => !prev);

  const handleLinkClick = () => {
    if (open) {
      setOpen(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/50 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#home" className="text-lg font-bold tracking-wide text-accent-cyan">
          Jeel Sojitra
        </a>
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={600}
              offset={-80}
              onClick={handleLinkClick}
              className={linkClasses}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle navigation"
          onClick={handleToggle}
        >
          <span className="inline-block h-6 w-6">
            <span
              className={`block h-0.5 w-full bg-gray-100 transition ${open ? 'translate-y-1.5 rotate-45' : ''}`}
            />
            <span
              className={`mt-1 block h-0.5 w-full bg-gray-100 transition ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`mt-1 block h-0.5 w-full bg-gray-100 transition ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-900/60 bg-slate-950/95 md:hidden"
          >
            <div className="flex flex-col px-4 py-3">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-72}
                  onClick={handleLinkClick}
                  className="py-2 text-base font-semibold text-gray-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
