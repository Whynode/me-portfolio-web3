import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const icon = (d) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const steps = (id) => [
  {
    title: id ? 'Pahami masalahnya' : 'Understand the problem',
    desc: id ? 'Duduk bersama pengguna dan ahli domain, seperti advokat dan HRD, sebelum menulis satu baris kode.' : 'Sit with users and domain experts, like advocates and recruiters, before writing a line of code.',
    icon: icon('M21 21l-5.2-5.2m0 0A7.5 7.5 0 105.2 5.2a7.5 7.5 0 0010.6 10.6z'),
  },
  {
    title: id ? 'Rancang sistemnya' : 'Design the system',
    desc: id ? 'Tentukan alur data, keamanan, dan bagian mana yang butuh AI serta mana yang harus pasti.' : 'Define data flow, security, and which parts need AI versus which must be deterministic.',
    icon: icon('M6.4 9.75L2.25 12l4.15 2.25m0-4.5l5.6 3 5.6-3m-11.2 0L2.25 7.5 12 2.25l9.75 5.25-4.15 2.25m0 0L21.75 12l-4.15 2.25m0 0l4.15 2.25L12 21.75 2.25 16.5l4.15-2.25m11.2 0l-5.6 3-5.6-3'),
  },
  {
    title: id ? 'Bangun dengan AI' : 'Build with AI',
    desc: id ? 'Kerjakan cepat dengan Claude Code dan otomasi n8n, lalu uji di setiap langkah.' : 'Move fast with Claude Code and n8n automation, testing at every step.',
    icon: icon('M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5'),
  },
  {
    title: id ? 'Rilis dan ukur' : 'Ship and measure',
    desc: id ? 'Luncurkan ke pengguna nyata, ukur waktu yang dihemat, lalu perbaiki dari data.' : 'Launch to real users, measure time saved, then improve from the data.',
    icon: icon('M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z'),
  },
];

export default function WorkProcess() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section className="rail-section">
      <SectionHeader
        eyebrow="WORKFLOW"
        title={id ? 'Proses' : 'Work'}
        accent={id ? 'Kerja' : 'Process'}
        subtitle={id ? 'Empat langkah dari ide sampai produk dipakai orang.' : 'Four steps from idea to a product people use.'}
      />

      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps(id).map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className="glass-card-interactive p-6 flex flex-col"
          >
            <div className="flex items-center justify-between">
              <span className="tile">{s.icon}</span>
              <span className="text-[13px] text-text-dim tabular-nums">0{i + 1}</span>
            </div>
            <h3 className="mt-8 text-[17px] font-medium text-text-primary">{s.title}</h3>
            <p className="mt-2 text-[14px] text-text-muted leading-relaxed">{s.desc}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
