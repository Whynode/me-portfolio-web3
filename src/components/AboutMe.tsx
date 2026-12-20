import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const values = (id: boolean) => [
  { title: id ? 'Dampak terukur' : 'Measurable impact', desc: id ? 'Setiap fitur diukur dari waktu yang dihemat dan pengguna yang terbantu.' : 'Every feature is measured by time saved and users helped.' },
  { title: id ? 'Cepat rilis' : 'Ship fast', desc: id ? 'Dari ide ke produk yang dipakai, dengan alur AI dan otomasi.' : 'From idea to a product in use, powered by AI and automation.' },
  { title: id ? 'Akurat dan bersumber' : 'Accurate and sourced', desc: id ? 'Jawaban AI harus bisa dicek ke sumber aslinya.' : 'AI answers must be traceable to their original source.' },
  { title: id ? 'Memimpin tim' : 'Team leadership', desc: id ? 'Menjembatani klien, desainer, dan engineer dalam satu alur kerja.' : 'Bridging clients, designers, and engineers in one workflow.' },
];

const facts = (id: boolean) => [
  { label: id ? 'Berbasis di' : 'Based in', value: id ? 'Jawa Barat, Indonesia' : 'West Java, Indonesia' },
  { label: id ? 'Cara kerja' : 'Work style', value: 'Remote' },
  { label: id ? 'Fokus' : 'Focus', value: 'LLM, RAG, AI Automation' },
  { label: id ? 'Pendidikan' : 'Education', value: id ? 'SMK Telematika, TKJ 2026' : 'SMK Telematika, Networking 2026' },
];

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[15px] font-medium text-text-primary mb-6">{children}</h3>
);

export default function AboutMe() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="about" className="rail-section">
      <SectionHeader
        eyebrow="ABOUT ME"
        title={id ? 'Tentang' : 'About'}
        accent={id ? 'Saya' : 'Me'}
        subtitle={id ? 'Engineer yang membangun produk AI dan memimpin timnya sampai produk itu dipakai orang.' : 'An engineer who builds AI products and leads the team until people actually use them.'}
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-start">
        {/* Left: who I am */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <ColumnTitle>{id ? 'Siapa saya' : 'Who I am'}</ColumnTitle>
          <p className="text-[22px] md:text-[26px] leading-[1.35] font-medium tracking-[-0.02em] text-text-primary">
            {id ? (
              <>Saya membangun produk AI untuk dunia hukum dan karier. <span className="text-text-dim">Asisten riset di atas 880.000+ dokumen resmi, portal berita hukum, sistem uji tuntas perusahaan, dan platform karier dengan 12.000+ lowongan.</span> Saya menulis kodenya, merancang sistemnya, dan memimpin timnya.</>
            ) : (
              <>I build AI products for law and careers. <span className="text-text-dim">A research assistant over 880,000+ official documents, a legal news portal, a corporate due diligence system, and a career platform with 12,000+ jobs.</span> I write the code, design the system, and lead the team.</>
            )}
          </p>

          <dl className="glass-card mt-8 grid grid-cols-2 overflow-hidden">
            {facts(id).map((f, i) => (
              <div key={f.label} className={`p-5 border-glass-border ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t' : ''}`}>
                <dt className="text-[12px] text-text-dim">{f.label}</dt>
                <dd className="mt-1 text-[15px] text-text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right: values, 2 by 2 like the first version */}
        <div>
          <ColumnTitle>{id ? 'Nilai dan prinsip' : 'Values and principles'}</ColumnTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values(id).map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className="glass-card-interactive p-5"
              >
                <span className="tile !w-10 !h-10 text-[13px] font-medium tabular-nums">0{i + 1}</span>
                <h4 className="mt-5 text-[16px] font-medium text-text-primary">{v.title}</h4>
                <p className="mt-1.5 text-[13.5px] text-text-muted leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
