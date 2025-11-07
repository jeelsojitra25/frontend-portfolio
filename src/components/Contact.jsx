import { useState } from 'react';
import { motion } from 'framer-motion';

const API_BASE = import.meta.env.VITE_BACKEND_URL ?? 'https://springboot-portfolio.onrender.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = event => {
    const { name, value } = event.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('Failed to send');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold">Contact</h2>
      <p className="text-gray-300 max-w-2xl">
        Have an idea, internship, or collaboration in mind? Let’s chat.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-gray-200">
            Name
            <input
              required
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-3 focus:border-accent-cyan focus:outline-none"
            />
          </label>
          <label className="text-sm font-semibold text-gray-200">
            Email
            <input
              required
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-3 focus:border-accent-cyan focus:outline-none"
            />
          </label>
        </div>
        <label className="text-sm font-semibold text-gray-200">
          Message
          <textarea
            required
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-3 focus:border-accent-cyan focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-accent-cyan px-6 py-3 font-semibold text-slate-900 shadow-lg shadow-accent-cyan/30 transition hover:bg-accent-blue hover:text-white disabled:opacity-50"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'success' && <p className="text-green-400">Message sent! I’ll reply soon.</p>}
        {status === 'error' && <p className="text-red-400">Something went wrong. Please try again.</p>}
      </form>
    </motion.div>
  );
}
