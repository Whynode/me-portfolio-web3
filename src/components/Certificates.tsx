import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

import mtcnaImage from '../assets/images/cer-image/MTCNA.jpg';
import aiBasicImage from '../assets/images/cer-image/Belajar Dasar AI.jpg';
import cloudAwsImage from '../assets/images/cer-image/Belajar Dasar Cloud dan Gen AI di AWS.jpg';
import dataVizImage from '../assets/images/cer-image/Belajar Dasar Visualisasi Data.jpg';
import softwareDevImage from '../assets/images/cer-image/Dasar Pemrograman untuk Menjadi Pengembang Software.jpg';
import pythonImage from '../assets/images/cer-image/Memulai Pemrograman dengan Python.jpg';
import logicImage from '../assets/images/cer-image/Programming Logic 101.jpg';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

const certificates: Certificate[] = [
  { title: 'MikroTik Certified Network Associate', issuer: 'MikroTik', date: '2026', image: mtcnaImage, description: 'Ranked 1st among 59 students with a 100% score. Certified expertise in MikroTik networking and RouterOS.' },
  { title: 'Basic AI Essentials', issuer: 'Dicoding x Google Cloud', date: '2025', image: aiBasicImage, description: "Fundamental AI, machine learning, and deep learning concepts through Dicoding's Google Cloud partner program." },
  { title: 'Cloud & Generative AI Basics', issuer: 'Dicoding x AWS', date: '2025', image: cloudAwsImage, description: 'AWS Cloud infrastructure and the core concepts of machine learning and generative AI.' },
  { title: 'Data Visualization Foundations', issuer: 'Dicoding x Google Devs', date: '2025', image: dataVizImage, description: 'Data storytelling and visualization with Google Sheets following established design principles.' },
  { title: 'Software Development Fundamentals', issuer: 'Dicoding', date: '2025', image: softwareDevImage, description: 'Core HTML, CSS, and JavaScript skills for software development based on industry standards.' },
  { title: 'Python Programming', issuer: 'Dicoding x Google Devs', date: '2025', image: pythonImage, description: 'Python training covering data handling, control flow, and object oriented programming foundations.' },
  { title: 'Programming Logic 101', issuer: 'Dicoding', date: '2025', image: logicImage, description: 'Logic gates and computational thinking methods for solving programming problems.' },
];

export default function Certificates() {
  const { lang } = useLanguage();
  const id = lang === 'id';
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const [featured, rest] = [certificates.slice(0, 2), certificates.slice(2)];
  const Meta = ({ c }: { c: Certificate }) => (
    <div className="flex justify-between items-center gap-3 pt-3 mt-auto border-t border-glass-border text-[12.5px] text-text-dim">
      <span>{c.issuer}</span>
      <span className="tabular-nums">{c.date}</span>
    </div>
  );

  return (
    <section id="certificates" className="rail-section">
      <SectionHeader
        eyebrow="CERTIFICATIONS"
        title={id ? 'Galeri' : 'Certificate'}
        accent={id ? 'Sertifikasi' : 'Gallery'}
        subtitle={id ? 'Juara 1 dari 59 peserta MTCNA dengan nilai 100%, ditambah kelas AI dan pemrograman.' : 'First of 59 MTCNA candidates with a 100% score, plus AI and programming courses.'}
      />

      {/* Featured pair, as in the first version */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-5">
        {featured.map((cert, i) => (
          <motion.button
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            onClick={() => setSelected(cert)}
            className="glass-card-interactive group flex flex-col text-left p-2 cursor-pointer"
          >
            <div className="h-[260px] overflow-hidden rounded-[13px] bg-bg-elevated">
              <img src={cert.image} alt={cert.title} loading="lazy" className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col flex-1 p-4 pt-5">
              <h3 className="text-[18px] font-medium text-text-primary">{cert.title}</h3>
              <p className="mt-2 mb-4 text-[14px] text-text-muted leading-relaxed line-clamp-2">{cert.description}</p>
              <Meta c={cert} />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
        {rest.map((cert, i) => (
          <motion.button
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            onClick={() => setSelected(cert)}
            className="glass-card-interactive group flex flex-col text-left p-2 cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[13px] bg-bg-elevated">
              <img src={cert.image} alt={cert.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-col flex-1 p-3.5 pt-4">
              <h3 className="mb-3 text-[14.5px] font-medium text-text-primary leading-snug line-clamp-2">{cert.title}</h3>
              <Meta c={cert} />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center px-4 glass-strong"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ scale: 0.97, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, y: 12, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card bg-bg-card p-4 max-w-3xl w-full relative flex flex-col md:flex-row gap-5"
            >
              <button onClick={() => setSelected(null)} aria-label={id ? 'Tutup' : 'Close'} className="tile !w-8 !h-8 !rounded-full absolute top-3 right-3 z-10 !text-text-primary cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="md:w-1/2 h-[300px] rounded-[13px] overflow-hidden bg-bg-elevated border border-glass-border">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-contain" />
              </div>
              <div className="md:w-1/2 flex flex-col justify-center p-2">
                <h3 className="text-xl font-medium text-text-primary leading-tight">{selected.title}</h3>
                <p className="mt-1.5 text-[13px] text-text-dim">{selected.issuer} · {selected.date}</p>
                <p className="mt-4 text-[15px] text-text-muted leading-relaxed">{selected.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
