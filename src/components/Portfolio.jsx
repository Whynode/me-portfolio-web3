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

// Card layout from the first version: image on top, then title, summary and stack.
function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.slug}`} className="glass-card-interactive group flex flex-col h-full p-2">
      <div className="h-48 overflow-hidden rounded-[13px] bg-bg-elevated">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-col flex-1 p-4 pt-5">
        <p className="text-[12px] text-text-dim">{project.category}</p>
        <h3 className="mt-0.5 text-[18px] font-medium text-text-primary group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="mt-2 text-[14px] text-text-muted leading-relaxed line-clamp-3">{project.description}</p>
        <p className="mt-auto pt-4 text-[12.5px] text-text-dim">{project.tech.join(' · ')}</p>
      </div>
    </Link>
  );
}

function FeaturedCard({ project, id }) {
  return (
    <Link to={`/project/${project.slug}`} className="glass-card-interactive group grid lg:grid-cols-[1.55fr_1fr] gap-2 p-2">
      <div className="aspect-[16/10] overflow-hidden rounded-[13px] bg-bg-elevated">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-5 md:p-8">
        <p className="text-[12px] text-text-dim">{project.category}</p>
        <h3 className="mt-1 text-3xl md:text-[38px] font-medium text-text-primary tracking-tight group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="mt-4 text-[16px] text-text-muted leading-relaxed">{project.description}</p>
        <p className="mt-5 text-[13px] text-text-dim">{project.tech.join(' · ')}</p>
        <span className="btn-primary self-start mt-7">{id ? 'Lihat detail' : 'View details'} <span aria-hidden>→</span></span>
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
        title={id ? 'Karya &' : 'Portfolio &'}
        accent={id ? 'Portofolio' : 'Works'}
        subtitle={id ? 'Lima produk yang saya bangun dan pimpin, semuanya aktif.' : 'Five products I built and led, all of them live.'}
      />

      {/* JagaHukum leads as one large card, the other four sit in a row beneath it. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="mb-5"
      >
        <FeaturedCard project={first} id={id} />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {rest.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
