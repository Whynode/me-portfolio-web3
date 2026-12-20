import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from './Navbar';

import imgJagaHukum from '../assets/portfolio_image/project-jagahukum.jpg';
import imgInfoLoker from '../assets/portfolio_image/project-infoloker.jpg';
import imgCorplex from '../assets/portfolio_image/project-corplex.jpg';
import imgVico from '../assets/portfolio_image/project-vico.png';

function Card3D({ children, className }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ rotateX: (0.5 - y) * 6, rotateY: (x - 0.5) * 6 });
    setSpotlight({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={tilt}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
        style={{
          background: `radial-gradient(250px circle at ${spotlight.x}% ${spotlight.y}%, rgba(167,139,250,0.07), transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const { lang } = useLanguage();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const projects = (lang) => [
    {
      slug: 'jagahukum',
      image: imgJagaHukum,
      category: 'LEGAL AI',
      title: 'JagaHukum',
      description: lang === 'id' ? 'Asisten riset hukum Indonesia berbasis AI di atas 880.000+ dokumen resmi, setiap jawaban disertai kutipan pasal.' : 'AI legal research assistant for Indonesian law over 880,000+ official documents, every answer cites its source.',
      tech: ['LLM', 'RAG', 'Agentic AI', 'Claude Code'],
    },
    {
      slug: 'infoloker',
      image: imgInfoLoker,
      category: 'CAREER AI',
      title: 'InfoLoker',
      description: lang === 'id' ? 'Asisten karier untuk lulusan baru dengan 12.000+ lowongan terverifikasi, CV ramah ATS, dan latihan wawancara suara.' : 'Career assistant for fresh graduates with 12,000+ verified jobs, ATS friendly CVs, and voice interview practice.',
      tech: ['Full Stack', 'AI Voice', 'Job Aggregation', 'n8n'],
    },
    {
      slug: 'corplex',
      image: imgCorplex,
      category: 'LEGALTECH',
      title: 'Corplex',
      description: lang === 'id' ? 'Platform uji tuntas hukum berkelanjutan yang memeriksa 8 aspek perusahaan dengan isolasi data 4 lapis.' : 'Continuous legal due diligence platform that checks 8 company aspects with 4 layer data isolation.',
      tech: ['Multi Tenant', 'Row Level Security', 'LLM', 'Audit Log'],
    },
    {
      slug: 'vico-prd-generator',
      image: imgVico,
      category: 'AI TOOL',
      title: 'VICO | PRD Generator',
      description: lang === 'id' ? 'Generator dokumen kebutuhan produk berbasis AI yang mengubah ide menjadi dokumen teknis siap dieksekusi.' : 'AI powered PRD generator that turns ideas into ready to build technical documents.',
      tech: ['Next.js 14', 'TypeScript', 'AI', 'Vercel'],
    }
  ];

  return (
    <section className="py-20 lg:py-28 relative z-10" id="portfolio">
      <div className="glow-blob glow-blob-purple w-[400px] h-[400px] absolute top-[30%] left-[-8%] opacity-[0.06]"></div>

      <div className="max-w-6xl mx-auto px-6" ref={containerRef}>
        
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent text-[10px] font-semibold tracking-widest mb-4">
            SELECTED WORK
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            {lang === 'id' ? 'Karya &' : 'Portfolio'} <span className="text-gradient">{lang === 'id' ? 'Portofolio' : '& Works'}</span>
          </h2>
          <p className="text-text-muted max-w-md mx-auto text-sm">
            {lang === 'id' ? 'Produk AI yang saya bangun dan pimpin, semuanya sudah bisa dicoba.' : 'AI products I have built and led, all of them live.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects(lang).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
                <Link to={`/project/${project.slug}`} className="group block" data-hover>
                  <Card3D className="glass-card-interactive rounded-2xl group relative overflow-hidden">
                    <div className="h-48 w-full bg-bg-card relative overflow-hidden rounded-t-2xl">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/40 to-transparent"></div>
                      <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg glass-strong text-[9px] font-bold text-accent tracking-wider">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-5 relative z-20">
                      <h3 className="text-sm font-bold text-text-primary mb-1.5 group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md glass-card text-[9px] font-medium text-text-dim">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card3D>
                </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
