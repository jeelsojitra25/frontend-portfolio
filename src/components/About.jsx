import { motion } from 'framer-motion';

const skills = [
  'Java',
  'Spring Boot',
  'React',
  'Node.js',
  'Unity (C#)',
  'SQL',
  'Finance Analytics',
  'AI Research',
];

export default function About() {
  return (
    <motion.div
      className="space-y-5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold">About</h2>
      <p className="text-gray-300">
        Jeel is a Computer Science student who loves building modern, full-stack experiences—from Spring Boot APIs and
        React dashboards to Unity games. He blends technical depth with product thinking, constantly exploring AI and
        finance analytics to craft smarter tools.
      </p>
      <p className="text-gray-300">
        Recent coursework includes Databases (ACS-3902), Software Design (ACS-3913), and Game Development (ACS-3922).
        Outside class, he experiments with creative apps, AI copilots, and ways to visualize markets.
      </p>
      <ul className="flex flex-wrap gap-3 text-sm text-gray-200">
        {skills.map(skill => (
          <li key={skill} className="rounded-full border border-slate-800 px-4 py-2">
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
