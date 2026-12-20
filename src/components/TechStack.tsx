import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from './Navbar';

const techCategories = (lang: string) => [
  {
    title: lang === 'id' ? 'Bahasa & Framework' : 'Languages & Frameworks',
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    skills: ["TypeScript", "JavaScript", "Python", "PHP", "React.js", "Next.js", "Node.js", "Tailwind CSS"]
  },
  {
    title: lang === 'id' ? 'Arsitektur AI & Tools' : 'AI Architecture & Tools',
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    skills: ["LLM", "RAG", "Agentic AI", "Claude Code", "n8n", "Prompt Engineering", "Vector Search", "Figma (UI/UX)"]
  },
  {
    title: lang === 'id' ? 'Sistem Eksekusi (DevOps)' : 'Execution Systems (DevOps)',
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3 3 0 012.7-1.35h7.126c1.06 0 2.08.264 3.008.702l8.795 5.148a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-.9 2.7L16.5 21.9a3 3 0 01-2.7.9H6.309a3 3 0 01-2.7-.9L.9 17.3a4.5 4.5 0 01.9-2.7" />
      </svg>
    ),
    skills: ["Git & GitHub", "Vercel", "PostgreSQL", "Supabase", "Docker", "Linux VPS", "GitHub Actions"]
  }
];

function TechPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-full text-gray-300 text-sm font-medium tracking-wide flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/60 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_15px_rgba(167,139,250,0.3)] cursor-default">
      {children}
    </span>
  );
}

export default function TechStack() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="techstack" className="py-20 lg:py-28 relative z-10">
      <div className="glow-blob glow-blob-purple w-[400px] h-[400px] absolute top-[20%] right-[-10%] opacity-[0.08]"></div>

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent text-[10px] font-semibold tracking-widest mb-4">
            TECH STACK
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {lang === 'id' ? 'Matriks' : 'Tech'} <span className="text-gradient">{lang === 'id' ? 'Keahlian' : 'Matrix'}</span>
          </h2>
          <p className="text-text-muted max-w-xl mx-auto text-sm">
            {lang === 'id' ? 'Infrastruktur teknologi yang saya kuasai untuk membangun ekosistem digital.' : 'The technology infrastructure I master to build digital ecosystems.'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {techCategories(lang).map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.15, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="glass-card-interactive p-8 rounded-2xl h-full cursor-default group relative overflow-hidden">
                <div className="glow-blob glow-blob-purple w-[200px] h-[200px] absolute top-[-30%] left-[-30%] opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-glass-border relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/15 to-accent/5 border border-accent/20 flex items-center justify-center shadow-[0_4px_12px_rgba(167,139,250,0.1),inset_0_1px_0_rgba(255,255,255,0.06)]" style={{ transform: 'perspective(200px) rotateX(5deg)' }}>
                    {category.icon}
                  </div>
                  <h3 className="text-sm font-bold text-text-primary tracking-wide uppercase">{category.title}</h3>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-6 relative z-10">
                  {category.skills.map((skill, sIdx) => (
                    <TechPill key={sIdx}>{skill}</TechPill>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
