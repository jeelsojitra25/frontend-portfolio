import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center space-y-6"
    >
      <p className="text-xs uppercase tracking-[0.5em] text-accent-cyan">Hello there 👋</p>
      <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">Jeel Sojitra</h1>
      <p className="max-w-2xl text-lg text-gray-300 sm:text-xl">
        Software Developer • Building AI & Web Solutions 🚀
        <br />
        Spring Boot, React, Unity, and finance-driven analytics.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="projects"
          smooth
          duration={600}
          offset={-90}
          className="rounded-full bg-accent-blue px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-accent-blue/40 transition hover:bg-accent-cyan hover:text-slate-900 cursor-pointer"
        >
          View Projects
        </Link>
        <a
          href="#contact"
          className="rounded-full border border-accent-cyan px-6 py-3 font-semibold text-accent-cyan transition hover:bg-accent-cyan/10"
        >
          Contact
        </a>
      </div>
    </motion.div>
  );
}
