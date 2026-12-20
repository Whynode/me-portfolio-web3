import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

import imgJagaHukum from '../assets/portfolio_image/project-jagahukum.jpg';
import imgInfoLoker from '../assets/portfolio_image/project-infoloker.jpg';
import imgCorplex from '../assets/portfolio_image/project-corplex.jpg';
import imgJuncto from '../assets/portfolio_image/project-juncto.jpg';
import imgVico from '../assets/portfolio_image/project-vico.png';

const projects = (id) => [
  {
    slug: 'jagahukum',
    image: imgJagaHukum,
    category: 'Legal AI',
    title: 'JagaHukum',
    description: id ? 'Asisten riset hukum Indonesia berbasis AI di atas 880.000+ dokumen resmi, setiap jawaban disertai kutipan pasal.' : 'AI legal research assistant for Indonesian law over 880,000+ official documents, every answer cites its source.',
    tech: ['LLM', 'RAG', 'Agentic AI', 'Claude Code'],
  },
  {
    slug: 'juncto',
    image: imgJuncto,
    category: id ? 'Media hukum' : 'Legal media',
    title: 'Juncto Media',
    description: id ? 'Portal berita hukum nasional dan daerah dengan 5 rubrik, pencarian regulasi, dan asisten hukum JO.AI.' : 'National and regional legal news portal with 5 desks, regulation search, and the JO.AI legal assistant.',
    tech: ['Next.js', 'JO.AI', 'Cloudflare Pages', 'n8n'],
  },
  {
    slug: 'infoloker',
    image: imgInfoLoker,
    category: 'Career AI',
    title: 'InfoLoker',
    description: id ? 'Asisten karier untuk lulusan baru dengan 12.000+ lowongan terverifikasi, CV ramah ATS, dan latihan wawancara suara.' : 'Career assistant for fresh graduates with 12,000+ verified jobs, ATS friendly CVs, and voice interview practice.',
    tech: ['Full Stack', 'AI Voice', 'Job Aggregation', 'n8n'],
  },
  {
    slug: 'corplex',
    image: imgCorplex,
    category: 'Legaltech',
    title: 'Corplex',
    description: id ? 'Platform uji tuntas hukum berkelanjutan yang memeriksa 8 aspek perusahaan dengan isolasi data 4 lapis.' : 'Continuous legal due diligence platform that checks 8 company aspects with 4 layer data isolation.',
    tech: ['Multi Tenant', 'Row Level Security', 'LLM', 'Audit Log'],
  },
  {
    slug: 'vico-prd-generator',
    image: imgVico,
    category: 'AI Tool',
    title: 'VICO',
    description: id ? 'Generator dokumen kebutuhan produk berbasis AI yang mengubah ide menjadi dokumen teknis siap dieksekusi.' : 'AI powered PRD generator that turns ideas into ready to build technical documents.',
    tech: ['Next.js 14', 'TypeScript', 'AI', 'Vercel'],
  },
];

function ProjectCard({ project, featured }) {
  return (
    <Link
      to={`/project/${project.slug}`}
      className={`glass-card-interactive group block p-2.5 ${featured ? 'md:grid md:grid-cols-[1.4fr_1fr] md:items-center' : ''}`}
    >
      <div className="overflow-hidden rounded-[14px] bg-bg-elevated aspect-[16/10]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className={featured ? 'p-5 md:p-10' : 'p-5 pt-6'}>
        <p className="text-[12px] text-text-dim">{project.category}</p>
        <h3 className={`mt-1 font-medium text-text-primary ${featured ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
        <p className="mt-3 text-[15px] text-text-muted leading-relaxed">{project.description}</p>
        <p className="mt-4 text-[13px] text-text-dim">{project.tech.join(' · ')}</p>
        <p className="mt-5 text-[14px] font-medium text-accent">
          Detail <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </p>
      </div>
    </Link>
  );
}

export default function Portfolio() {
  const { lang } = useLanguage();
  const id = lang === 'id';
  const [first, ...rest] = projects(id);

  return (
    <section id="portfolio" className="rail-section">
      <SectionHeader
        eyebrow={id ? 'Proyek' : 'Projects'}
        title={id ? 'Produk yang sudah dipakai orang.' : 'Products people already use.'}
        subtitle={id ? 'Lima produk yang saya bangun dan pimpin, semuanya bisa dicoba langsung.' : 'Five products I have built and led, all of them live.'}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="space-y-5"
      >
        <ProjectCard project={first} featured />
        <div className="grid md:grid-cols-2 gap-5">
          {rest.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </motion.div>
    </section>
  );
}
