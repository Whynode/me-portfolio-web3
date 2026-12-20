import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const techCategories = (id: boolean) => [
  {
    title: id ? 'Bahasa dan framework' : 'Languages and frameworks',
    skills: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
  {
    title: id ? 'AI dan otomasi' : 'AI and automation',
    skills: ['LLM', 'RAG', 'Agentic AI', 'Claude Code', 'n8n', 'Prompt Engineering', 'Vector Search', 'Figma'],
  },
  {
    title: id ? 'Infrastruktur' : 'Infrastructure',
    skills: ['Git & GitHub', 'Vercel', 'PostgreSQL', 'Supabase', 'Docker', 'Linux VPS', 'GitHub Actions'],
  },
];

export default function TechStack() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="techstack" className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Keahlian' : 'Skills'}
        title={id ? 'Alat yang saya pakai setiap hari.' : 'The tools I use every day.'}
        subtitle={id ? 'Dari model bahasa dan pipeline RAG sampai deployment di server sendiri.' : 'From language models and RAG pipelines to deploying on my own servers.'}
      />

      <div className="glass-card grid md:grid-cols-3 overflow-hidden">
        {techCategories(id).map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={`p-7 md:p-8 border-glass-border ${i > 0 ? 'border-t md:border-t-0 md:border-l' : ''}`}
          >
            <h3 className="text-[13px] text-text-muted">{cat.title}</h3>
            <ul className="mt-6 space-y-2.5">
              {cat.skills.map((skill) => (
                <li key={skill} className="text-[17px] text-text-primary">{skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
