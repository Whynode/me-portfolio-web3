import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const icon = (d: string) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const techCategories = (id: boolean) => [
  {
    title: id ? 'Bahasa dan framework' : 'Languages and frameworks',
    icon: icon('M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5'),
    skills: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
  {
    title: id ? 'AI dan otomasi' : 'AI and automation',
    icon: icon('M9.8 15.9L9 18.75l-.8-2.85a4.5 4.5 0 00-3.1-3.1L2.25 12l2.85-.8a4.5 4.5 0 003.1-3.1L9 5.25l.8 2.85a4.5 4.5 0 003.1 3.1l2.85.8-2.85.8a4.5 4.5 0 00-3.1 3.1zM18.26 8.7L18 9.75l-.26-1.04a3.4 3.4 0 00-2.45-2.45L14.25 6l1.04-.26a3.4 3.4 0 002.45-2.45L18 2.25l.26 1.04a3.4 3.4 0 002.45 2.45l1.04.26-1.04.26a3.4 3.4 0 00-2.45 2.45z'),
    skills: ['LLM', 'RAG', 'Agentic AI', 'Claude Code', 'n8n', 'Prompt Engineering', 'Vector Search', 'Figma'],
  },
  {
    title: id ? 'Infrastruktur' : 'Infrastructure',
    icon: icon('M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.74 5.1a3 3 0 012.7-1.35h7.12a3 3 0 012.7 1.35l2.84 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.01v.01h-.01v-.01zm0-6h.01v.01h-.01v-.01z'),
    skills: ['Git & GitHub', 'Vercel', 'PostgreSQL', 'Supabase', 'Docker', 'Linux VPS', 'GitHub Actions', 'Cloudflare Pages'],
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

      <div className="grid md:grid-cols-3 gap-5">
        {techCategories(id).map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="glass-card-interactive p-6 md:p-7"
          >
            <div className="flex items-center gap-3.5 pb-5 border-b border-glass-border">
              <span className="tile">{cat.icon}</span>
              <h3 className="text-[16px] font-medium text-text-primary">{cat.title}</h3>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {cat.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5 text-[14px] text-text-primary">
                  <span className="w-1.5 h-1.5 rounded-[2px] bg-accent shrink-0" aria-hidden />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
