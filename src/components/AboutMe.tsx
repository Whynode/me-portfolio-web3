import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';

const facts = (id: boolean) => [
  { label: id ? 'Berbasis di' : 'Based in', value: id ? 'Jawa Barat, Indonesia' : 'West Java, Indonesia' },
  { label: id ? 'Cara kerja' : 'Work style', value: id ? 'Remote' : 'Remote' },
  { label: id ? 'Fokus' : 'Focus', value: 'LLM, RAG, AI Automation' },
  { label: id ? 'Pendidikan' : 'Education', value: id ? 'SMK Telematika, TKJ 2026' : 'SMK Telematika, Networking 2026' },
];

const values = (id: boolean) => [
  { title: id ? 'Dampak terukur' : 'Measurable impact', desc: id ? 'Setiap fitur diukur dari waktu yang dihemat dan pengguna yang terbantu.' : 'Every feature is measured by time saved and users helped.' },
  { title: id ? 'Cepat rilis' : 'Ship fast', desc: id ? 'Dari ide ke produk yang dipakai, dengan alur AI dan otomasi.' : 'From idea to a product in use, powered by AI and automation.' },
  { title: id ? 'Akurat dan bersumber' : 'Accurate and sourced', desc: id ? 'Jawaban AI harus bisa dicek ke sumber aslinya.' : 'AI answers must be traceable to their original source.' },
  { title: id ? 'Memimpin tim' : 'Team leadership', desc: id ? 'Menjembatani klien, desainer, dan engineer dalam satu alur kerja.' : 'Bridging clients, designers, and engineers in one workflow.' },
];

export default function AboutMe() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="about" className="rail-section">
      <p className="eyebrow text-center">ABOUT ME</p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="text-[28px] md:text-[40px] lg:text-[46px] leading-[1.18] font-medium tracking-[-0.03em] text-text-primary max-w-5xl mx-auto text-center"
      >
        {id ? (
          <>Saya membangun produk AI untuk dunia hukum dan karier. <span className="text-text-dim">Asisten riset di atas 880.000+ dokumen resmi, portal berita hukum dengan asisten JO.AI, sistem uji tuntas perusahaan, dan platform karier dengan 12.000+ lowongan.</span> Saya menulis kodenya, merancang sistemnya, dan memimpin timnya sampai produk itu benar benar dipakai.</>
        ) : (
          <>I build AI products for law and careers. <span className="text-text-dim">A research assistant over 880,000+ official documents, a legal news portal with the JO.AI assistant, a corporate due diligence system, and a career platform with 12,000+ jobs.</span> I write the code, design the system, and lead the team until people actually use it.</>
        )}
      </motion.p>

      <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-glass-border">
        {facts(id).map((f, i) => (
          <div key={f.label} className={`py-6 px-4 text-center border-b border-glass-border ${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <dt className="text-[13px] text-text-dim">{f.label}</dt>
            <dd className="mt-1.5 text-[16px] text-text-primary">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {values(id).map((v, i) => (
          <div key={v.title} className="glass-card-interactive p-6">
            <span className="tile text-[14px] font-medium tabular-nums">0{i + 1}</span>
            <h3 className="mt-6 text-[17px] font-medium text-text-primary">{v.title}</h3>
            <p className="mt-2 text-[14px] text-text-muted leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
