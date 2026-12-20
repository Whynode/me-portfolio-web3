import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

const roles = (id: boolean) => [
  { period: id ? 'Agu 2026 s.d. kini' : 'Aug 2026 to now', role: 'AI Engineer', org: 'JagaHukum, PT Sarana Keadilan Nasional', desc: id ? 'Membangun asisten riset hukum berbasis RAG di atas 880.000+ dokumen resmi dengan waktu jawab di bawah 500 ms.' : 'Building a RAG legal research assistant over 880,000+ official documents with answers in under 500 ms.' },
  { period: id ? 'Nov 2026 s.d. kini' : 'Nov 2026 to now', role: 'Full Stack Developer', org: 'InfoLoker, PT Sarana Keadilan Nasional', desc: id ? 'Membangun platform karier dengan 12.000+ lowongan terverifikasi, CV ramah ATS, dan latihan wawancara berbasis AI.' : 'Building a career platform with 12,000+ verified jobs, ATS friendly CVs, and AI interview practice.' },
  { period: id ? 'Jul 2026 s.d. kini' : 'Jul 2026 to now', role: id ? 'Software Engineer, lalu Technical Project Manager' : 'Software Engineer, then Technical Project Manager', org: 'Corplex, Firma MRWP', desc: id ? 'Memimpin sistem uji tuntas hukum perusahaan yang menilai 8 aspek dengan isolasi data 4 lapis.' : 'Leading a corporate legal due diligence system that scores 8 aspects with 4 layer data isolation.' },
  { period: id ? 'Jun 2026 s.d. kini' : 'Jun 2026 to now', role: 'Project Manager', org: 'Juncto Media', desc: id ? 'Memimpin pembangunan portal berita hukum dengan 5 rubrik dan asisten JO.AI bersama tim 5 orang.' : 'Leading a legal news portal with 5 desks and the JO.AI assistant, with a team of 5.' },
  { period: id ? 'Jun s.d. Agu 2026' : 'Jun to Aug 2026', role: 'Web Developer', org: 'JagaHukum, PT Sarana Keadilan Nasional', desc: id ? 'Membangun situs jagahukum.com dan mengurangi koordinasi manual tim advokat sekitar 30%.' : 'Built jagahukum.com and cut manual coordination with the advocate team by about 30%.' },
  { period: '2026', role: 'Full Stack Developer', org: 'Novexia, Ferryshop, FlyRank', desc: id ? 'Mengembangkan 6 aplikasi web, sistem toko dengan 500+ produk, dan riset SEO untuk 750+ kata kunci.' : 'Built 6 web apps, a store system with 500+ products, and SEO research covering 750+ keywords.' },
  { period: '2025', role: id ? 'Magang' : 'Intern', org: 'BKPSDM Indramayu', desc: id ? 'Mendigitalkan 300+ dokumen kepegawaian di 3 bidang dan menghemat sekitar 20 jam kerja per bulan.' : 'Digitized 300+ staff documents across 3 divisions, saving about 20 work hours per month.' },
];

export default function Experience() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="experience" className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Pengalaman' : 'Experience'}
        title={id ? 'Tujuh peran, satu arah.' : 'Seven roles, one direction.'}
        subtitle={id ? 'Dari web developer sampai AI engineer dan pemimpin proyek, semuanya di produk yang dipakai orang.' : 'From web developer to AI engineer and project lead, all on products people use.'}
      />

      <ol className="border-t border-glass-border">
        {roles(id).map((r, i) => (
          <motion.li
            key={r.role + r.org}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.04, duration: 0.5 }}
            className="grid md:grid-cols-[180px_1fr_1.2fr] gap-x-8 gap-y-1.5 py-6 border-b border-glass-border"
          >
            <p className="text-[13px] text-text-dim tabular-nums md:pt-1">{r.period}</p>
            <div>
              <h3 className="text-[17px] font-medium text-text-primary">{r.role}</h3>
              <p className="text-[14px] text-text-muted">{r.org}</p>
            </div>
            <p className="text-[15px] text-text-muted leading-relaxed">{r.desc}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
