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

  return (
    <section id="certificates" className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Sertifikasi' : 'Certificates'}
        title={id ? 'Belajar yang tercatat.' : 'Learning on record.'}
        subtitle={id ? 'Juara 1 dari 59 peserta MTCNA dengan nilai 100%, ditambah enam kelas AI dan pemrograman.' : 'First of 59 MTCNA candidates with a 100% score, plus six AI and programming courses.'}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert, i) => (
          <motion.button
            key={cert.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
            onClick={() => setSelected(cert)}
            className="glass-card-interactive group text-left p-2.5 cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[14px] bg-bg-elevated">
              <img src={cert.image} alt={cert.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
            <div className="p-4 pt-5">
              <h3 className="text-[16px] font-medium text-text-primary leading-snug">{cert.title}</h3>
              <p className="mt-1.5 text-[13px] text-text-dim">{cert.issuer} · {cert.date}</p>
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
              className="glass-card bg-bg-card p-3 max-w-3xl w-full relative"
            >
              <button onClick={() => setSelected(null)} aria-label={id ? 'Tutup' : 'Close'} className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full glass-strong text-text-primary flex items-center justify-center cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <img src={selected.image} alt={selected.title} className="w-full max-h-[60vh] object-contain rounded-[14px] bg-bg-elevated" />
              <div className="p-5">
                <h3 className="text-xl font-medium text-text-primary">{selected.title}</h3>
                <p className="mt-1 text-[13px] text-text-dim">{selected.issuer} · {selected.date}</p>
                <p className="mt-3 text-[15px] text-text-muted leading-relaxed">{selected.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
