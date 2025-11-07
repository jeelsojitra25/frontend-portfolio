import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const API_BASE = import.meta.env.VITE_BACKEND_URL ?? '"https://springboot-portfolio.onrender.com"';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(`${API_BASE}/api/projects`);
        if (!response.ok) throw new Error('Failed to fetch projects');
        const data = await response.json();
        setProjects(data);
        setStatus('loaded');
      } catch (error) {
        console.error(error);
        setStatus('error');
      }
    }

    fetchProjects();
  }, []);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold">Projects</h2>
        <p className="text-gray-300 max-w-2xl">
          A mix of Spring Boot platforms, Unity experiments, and data-driven web apps.
        </p>
      </div>

      {status === 'loading' && <p className="text-gray-400">Loading the latest builds…</p>}
      {status === 'error' && (
        <p className="text-red-400">
          Couldn’t fetch projects right now. Please refresh or try again later.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => {
          const subtitle = project.subtitle || project.tagline;
          const tags = Array.isArray(project.tags)
            ? project.tags
            : project.tags?.split(',').map(tag => tag.trim());

          return (
            <motion.article
              key={project.id ?? project.slug ?? project.title ?? index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-2xl border border-slate-900 bg-slate-900/40 p-6 shadow-lg shadow-black/20"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">{project.title || project.name}</h3>
                  {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-accent-cyan hover:text-accent-blue"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
              <p className="mt-4 text-gray-300">{project.description}</p>
              {tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-200">
                  {tags.map(tag => (
                    <span key={tag} className="rounded-full border border-slate-800 px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
