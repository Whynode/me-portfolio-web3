import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const steps = (id) => [
  {
    title: id ? 'Pahami masalahnya' : 'Understand the problem',
    desc: id ? 'Duduk bersama pengguna dan ahli domain, seperti advokat dan HRD, sebelum menulis satu baris kode.' : 'Sit with users and domain experts, like advocates and recruiters, before writing a line of code.',
  },
  {
    title: id ? 'Rancang sistemnya' : 'Design the system',
    desc: id ? 'Tentukan alur data, keamanan, dan bagian mana yang butuh AI serta mana yang harus pasti.' : 'Define data flow, security, and which parts need AI versus which must be deterministic.',
  },
  {
    title: id ? 'Bangun dengan AI' : 'Build with AI',
    desc: id ? 'Kerjakan cepat dengan Claude Code dan otomasi n8n, lalu uji di setiap langkah.' : 'Move fast with Claude Code and n8n automation, testing at every step.',
  },
  {
    title: id ? 'Rilis dan ukur' : 'Ship and measure',
    desc: id ? 'Luncurkan ke pengguna nyata, ukur waktu yang dihemat, lalu perbaiki dari data.' : 'Launch to real users, measure time saved, then improve from the data.',
  },
];

export default function WorkProcess() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Cara kerja' : 'How I work'}
        title={id ? 'Empat langkah, dari ide sampai dipakai.' : 'Four steps, from idea to real use.'}
      />

      <ol className="glass-card grid sm:grid-cols-2 lg:grid-cols-4 overflow-hidden">
        {steps(id).map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={`p-7 border-glass-border ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} ${i === 2 ? 'sm:border-t lg:border-t-0 lg:border-l' : ''} ${i === 3 ? 'sm:border-t lg:border-t-0' : ''}`}
          >
            <p className="text-[12px] text-text-dim tabular-nums">0{i + 1}</p>
            <h3 className="mt-10 text-[17px] font-medium text-text-primary">{s.title}</h3>
            <p className="mt-2 text-[14px] text-text-muted leading-relaxed">{s.desc}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
