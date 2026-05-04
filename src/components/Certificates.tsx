import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useLanguage } from './Navbar';

// Import actual certificate images
import iqImage from '../assets/images/cer-image/IQper.jpg';
import mtcnaImage from '../assets/images/cer-image/MTCNA.jpg';
import aiBasicImage from '../assets/images/cer-image/Belajar Dasar AI.jpg';
import cloudAwsImage from '../assets/images/cer-image/Belajar Dasar Cloud dan Gen AI di AWS.jpg';
import dataVizImage from '../assets/images/cer-image/Belajar Dasar Visualisasi Data.jpg';
import softwareDevImage from '../assets/images/cer-image/Dasar Pemrograman untuk Menjadi Pengembang Software.jpg';
import pythonImage from '../assets/images/cer-image/Memulai Pemrograman dengan Python.jpg';
import logicImage from '../assets/images/cer-image/Programming Logic 101.jpg';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  description: string;
  isFeatured?: boolean;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "IQ Assessment Certificate",
    issuer: "by IQper.com",
    date: "2026",
    category: "COGNITIVE",
    image: iqImage,
    description: "Achieved a score of 102. Demonstrates strong foundational logical reasoning and cognitive problem-solving capabilities.",
    isFeatured: true,
  },
  {
    id: 2,
    title: "MikroTik Certified Network Associate",
    issuer: "by MikroTik",
    date: "2026",
    category: "NETWORKING",
    image: mtcnaImage,
    description: "Ranked 1st among 59 students with a 100% score. Certified expertise in MikroTik networking and RouterOS.",
    isFeatured: true,
  },
  {
    id: 3,
    title: "Basic AI Essentials",
    issuer: "by Dicoding x Google Cloud",
    date: "2025",
    category: "AI",
    image: aiBasicImage,
    description: "Fundamental AI, machine learning, and deep learning concepts mastered through Dicoding's Google Cloud partner program.",
  },
  {
    id: 4,
    title: "Cloud & Generative AI Basics",
    issuer: "by Dicoding x AWS",
    date: "2025",
    category: "CLOUD & AI",
    image: cloudAwsImage,
    description: "Mastered AWS Cloud infrastructure and explored core concepts of machine learning and generative AI.",
  },
  {
    id: 5,
    title: "Data Visualization Foundations",
    issuer: "by Dicoding x Google Devs",
    date: "2025",
    category: "DATA",
    image: dataVizImage,
    description: "Mastered effective data storytelling and visualization using Google Sheets following industry-best design principles.",
  },
  {
    id: 6,
    title: "Software Development Fundamentals",
    issuer: "by Dicoding",
    date: "2025",
    category: "DEVELOPMENT",
    image: softwareDevImage,
    description: "Acquired core skills in HTML, CSS, and JavaScript for software development based on industry standards.",
  },
  {
    id: 7,
    title: "Python Programming",
    issuer: "by Dicoding x Google Devs",
    date: "2025",
    category: "PROGRAMMING",
    image: pythonImage,
    description: "Comprehensive training in Python including data interaction, control flow, and object-oriented programming foundations.",
  },
  {
    id: 8,
    title: "Programming Logic 101",
    issuer: "by Dicoding",
    date: "2025",
    category: "LOGIC",
    image: logicImage,
    description: "Mastered logic gates and computational thinking methods to solve complex programming problems effectively.",
  },
];

export default function Certificates() {
  const { lang } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });

  return (
    <section id="certificates" className="py-20 lg:py-28 relative z-10">
      <div className="glow-blob glow-blob-blue w-[400px] h-[400px] absolute top-[30%] right-[-5%] opacity-[0.06]"></div>

      <div className="max-w-7xl mx-auto px-6" ref={containerRef}>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent text-[10px] font-semibold tracking-widest mb-4">
            CERTIFICATIONS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {lang === 'id' ? 'Galeri' : 'Certificate'} <span className="text-gradient">{lang === 'id' ? 'Sertifikasi' : 'Gallery'}</span>
          </h2>
        </motion.div>

        {/* Featured Certificates - IQ & MTCNA with special frames and normalized height */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16"
        >
          {/* IQ Assessment Certificate - Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onClick={() => setSelectedCert(certificates[0])}
            className="group glass-card-interactive rounded-2xl cursor-pointer overflow-hidden relative"
            data-hover
          >
            {/* Special frame effect for featured certificate */}
            <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl pointer-events-none z-10"></div>
            <div className="absolute inset-0 shadow-[0_0_30px_rgba(167,139,250,0.15)] pointer-events-none z-10"></div>
            
            <div className="flex flex-col h-full">
              {/* Normalized height container with object-fit: contain */}
              <div className="w-full h-[280px] relative overflow-hidden bg-bg-elevated">
                <img
                  src={certificates[0].image}
                  alt={certificates[0].title}
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold tracking-widest w-fit mb-3">
                  FEATURED
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  {certificates[0].title}
                </h3>
                <p className="text-text-muted text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
                  {certificates[0].description}
                </p>
                <div className="flex justify-between items-center text-[11px] text-text-muted border-t border-glass-border pt-3">
                  <span>{certificates[0].issuer}</span>
                  <span className="text-accent/50">{certificates[0].date}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MTCNA Certificate - Landscape */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => setSelectedCert(certificates[1])}
            className="group glass-card-interactive rounded-2xl cursor-pointer overflow-hidden relative"
            data-hover
          >
            {/* Special frame effect for featured certificate */}
            <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl pointer-events-none z-10"></div>
            <div className="absolute inset-0 shadow-[0_0_30px_rgba(167,139,250,0.15)] pointer-events-none z-10"></div>
            
            <div className="flex flex-col h-full">
              {/* Normalized height container with object-fit: contain */}
              <div className="w-full h-[280px] relative overflow-hidden bg-bg-elevated">
                <img
                  src={certificates[1].image}
                  alt={certificates[1].title}
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold tracking-widest w-fit mb-3">
                  FEATURED
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  {certificates[1].title}
                </h3>
                <p className="text-text-muted text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
                  {certificates[1].description}
                </p>
                <div className="flex justify-between items-center text-[11px] text-text-muted border-t border-glass-border pt-3">
                  <span>{certificates[1].issuer}</span>
                  <span className="text-accent/50">{certificates[1].date}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certificates.filter(cert => !cert.isFeatured).map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedCert(cert)}
              className="group glass-card-interactive rounded-2xl cursor-pointer overflow-hidden"
              data-hover
            >
              <div className="w-full aspect-[4/3] overflow-hidden relative">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 opacity-75 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent opacity-60"></div>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-bg-primary/70 backdrop-blur-xl text-[9px] font-bold text-accent border border-accent/20 tracking-widest">
                  {cert.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold text-text-primary mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  {cert.title}
                </h3>
                <div className="flex justify-between items-center text-[11px] text-text-muted border-t border-glass-border pt-3">
                  <span>{cert.issuer}</span>
                  <span className="text-accent/50">{cert.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-bg-primary/90 backdrop-blur-2xl"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30, opacity: 0 }} 
              animate={{ scale: 1, y: 0, opacity: 1 }} 
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ duration: 0.3, type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-card border border-glass-border rounded-3xl p-6 max-w-2xl w-full shadow-card relative overflow-hidden flex flex-col md:flex-row gap-6"
            >
              <button onClick={() => setSelectedCert(null)} className="absolute top-4 right-4 z-50 text-text-muted hover:text-text-primary bg-bg-elevated p-2 rounded-full transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="w-full md:w-1/2 h-[300px] rounded-2xl overflow-hidden border border-glass-border bg-bg-elevated">
                <img src={selectedCert.image} alt={selectedCert.title} className="w-full h-full object-contain" />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="mb-3 inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold tracking-widest w-fit">
                  {selectedCert.category}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2 leading-tight">{selectedCert.title}</h3>
                <p className="text-accent/60 font-medium mb-4 text-sm">{selectedCert.issuer} • {selectedCert.date}</p>
                <div className="bg-bg-primary/50 p-4 rounded-xl border border-glass-border">
                  <p className="text-text-muted leading-relaxed text-sm">{selectedCert.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
