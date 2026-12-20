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
        title={id ? 'Perjalanan' : 'Career'}
        accent={id ? 'Karier' : 'Journey'}
        subtitle={id ? 'Dari web developer sampai AI engineer dan pemimpin proyek.' : 'From web developer to AI engineer and project lead.'}
      />

      {/* Three columns: period left of the line, the line and dot, then the role aligned with the dot.
          The details sit in a soft gradient panel instead of a boxed card. */}
      <ol className="max-w-4xl mx-auto">
        {roles(id).map((r, i, all) => {
          const first = i === 0;
          const last = i === all.length - 1;
          return (
            <motion.li
              key={r.role + r.org}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="grid grid-cols-[15px_1fr] md:grid-cols-[140px_15px_1fr] gap-x-5 md:gap-x-6"
            >
              <p className="hidden md:block pt-[5px] text-right text-[13px] text-text-dim tabular-nums">{r.period}</p>

              <div className="relative" aria-hidden>
                <span className={`absolute left-[7px] w-px bg-glass-border ${first ? 'top-[12px]' : 'top-0'} ${last ? 'h-[12px]' : 'bottom-0'}`} />
                <span className="relative mt-[5px] w-[15px] h-[15px] rounded-full bg-bg-primary border border-line-strong flex items-center justify-center">
                  <span className="w-[5px] h-[5px] rounded-full bg-accent" />
                </span>
              </div>

              <div className={last ? '' : 'pb-10'}>
                <h3 className="text-[17px] leading-[26px] font-medium text-text-primary">{r.role}</h3>
                <p className="md:hidden text-[13px] text-text-dim tabular-nums">{r.period}</p>
                <div
                  className="mt-3 rounded-2xl p-5"
                  style={{ background: 'linear-gradient(90deg, color-mix(in oklab, var(--accent) 9%, transparent), transparent 85%)' }}
                >
                  <p className="text-[14px] text-text-primary">{r.org}</p>
                  <p className="mt-1.5 text-[14.5px] text-text-muted leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
