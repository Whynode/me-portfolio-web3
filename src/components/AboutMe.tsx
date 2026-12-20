import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';

const facts = (id: boolean) => [
  { label: id ? 'Berbasis di' : 'Based in', value: id ? 'Jawa Barat, Indonesia' : 'West Java, Indonesia' },
  { label: id ? 'Cara kerja' : 'Work style', value: 'Remote' },
  { label: id ? 'Fokus' : 'Focus', value: 'LLM, RAG, AI Automation' },
  { label: id ? 'Pendidikan' : 'Education', value: id ? 'SMK Telematika, TKJ 2026' : 'SMK Telematika, Networking 2026' },
];

export default function AboutMe() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="about" className="rail-section">
      {/* One dense justified statement plus a single row of facts. */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="max-w-4xl mx-auto text-[24px] md:text-[32px] leading-[1.3] font-medium tracking-[-0.025em] text-text-primary text-justify [text-align-last:center]"
      >
        {id ? (
          <>Saya membangun produk AI untuk hukum dan karier, <span className="text-text-dim">dari asisten riset di atas 880.000+ dokumen sampai platform dengan 12.000+ lowongan.</span> Saya menulis kodenya, merancang sistemnya, dan memimpin timnya sampai produk benar benar dipakai.</>
        ) : (
          <>I build AI products for law and careers, <span className="text-text-dim">from a research assistant over 880,000+ documents to a platform with 12,000+ jobs.</span> I write the code, design the system, and lead the team until people actually use it.</>
        )}
      </motion.p>

      <dl className="mt-14 max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-y border-glass-border">
        {facts(id).map((f, i) => (
          <div key={f.label} className={`py-5 px-3 text-center border-glass-border ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <dt className="text-[12px] text-text-dim">{f.label}</dt>
            <dd className="mt-1 text-[15px] text-text-primary">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
