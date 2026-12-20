import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import { useSmartJustify } from '../hooks/useSmartJustify';

const facts = (id: boolean) => [
  { label: id ? 'Berbasis di' : 'Based in', value: id ? 'Jawa Barat, Indonesia' : 'West Java, Indonesia' },
  { label: id ? 'Cara kerja' : 'Work style', value: 'Remote' },
  { label: id ? 'Fokus' : 'Focus', value: 'LLM, RAG, AI Automation' },
  { label: id ? 'Pendidikan' : 'Education', value: id ? 'SMK Telematika, TKJ 2026' : 'SMK Telematika, Networking 2026' },
];

// Numbers stay bright inside the muted proof sentences.
const N = ({ children }: { children: React.ReactNode }) => <span className="text-text-primary">{children}</span>;

export default function AboutMe() {
  const { lang } = useLanguage();
  const id = lang === 'id';
  const statementRef = useSmartJustify<HTMLParagraphElement>([lang]);

  return (
    <section id="about" className="rail-section">
      {/* Hook, proof by product, credibility, then a call to talk.
          Hook and close are bright, the proof is muted with its numbers lit, so a 10 second skim still lands.
          Font sizes 31 (ID) and 30 (EN) were measured at full content width so the last line is about 90% full before justifying it. */}
      <motion.p
        ref={statementRef}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className={`text-[20px] ${id ? 'md:text-[31px]' : 'md:text-[30px]'} leading-[1.42] font-medium tracking-[-0.02em] text-text-muted text-justify`}
      >
        {id ? (
          <>
            <span className="text-text-primary">Riset hukum yang dulu makan berjam jam kini selesai dalam hitungan menit.</span>{' '}
            Itu yang saya bangun di JagaHukum, asisten AI yang membaca <N>880.000+ dokumen resmi</N> dan menjawab <N>di bawah 500 ms</N> lengkap dengan kutipan pasalnya.
            Di InfoLoker, <N>12.000+ lowongan</N> diperiksa agar lulusan baru tidak tertipu.
            Di Corplex, uji tuntas <N>8 aspek hukum</N> perusahaan berjalan terus, bukan setahun sekali.
            Di Juncto, berita hukum dari pusat sampai daerah sampai ke pembaca.{' '}
            <span className="text-text-primary">Saya menulis kodenya, merancang sistemnya, dan memimpin timnya untuk klien di Indonesia dan Uni Emirat Arab.</span>{' '}
            Butuh orang yang membawa ide AI sampai benar benar dipakai? <a href="#contact" className="text-accent hover:underline underline-offset-4">Mari bicara.</a>
          </>
        ) : (
          <>
            <span className="text-text-primary">Legal research that used to take hours now takes minutes.</span>{' '}
            That is what I built at JagaHukum, an AI assistant that reads <N>880,000+ official documents</N> and answers <N>in under 500 ms</N>, citing every article.
            At InfoLoker, <N>12,000+ job listings</N> are screened so fresh graduates do not get scammed.
            At Corplex, due diligence across <N>8 legal areas</N> runs continuously, not once a year.
            At Juncto, legal news reaches readers from the capital to every region.{' '}
            <span className="text-text-primary">I write the code, design the system, and lead the team, for clients in Indonesia and the United Arab Emirates.</span>{' '}
            Need someone who takes an AI idea all the way to real users? <a href="#contact" className="text-accent hover:underline underline-offset-4">Let's talk.</a>
          </>
        )}
      </motion.p>

      <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-glass-border">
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
