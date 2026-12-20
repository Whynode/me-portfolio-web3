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
import imgFerryshop from '../assets/portfolio_image/project-ferryshop.jpg';
import imgTelematika from '../assets/portfolio_image/project-telematika.jpg';

// Cards stay short on purpose: category, name, a two line summary. Everything else lives on the detail page.
const projects = (id) => [
  {
    slug: 'jagahukum',
    image: imgJagaHukum,
    category: 'Legal AI',
    title: 'JagaHukum',
    description: id ? 'Riset hukum AI di atas 880.000+ dokumen, lengkap dengan kutipan pasal.' : 'AI legal research over 880,000+ documents, citing every article.',
  },
  {
    slug: 'juncto',
    image: imgJuncto,
    category: id ? 'Media Hukum' : 'Legal Media',
    title: 'Juncto Media',
    description: id ? 'Portal berita hukum dari pusat sampai daerah, dengan asisten JO.AI.' : 'Legal news portal from capital to regions, with the JO.AI assistant.',
  },
  {
    slug: 'infoloker',
    image: imgInfoLoker,
    category: 'Career AI',
    title: 'InfoLoker',
    description: id ? 'Platform karier dengan 12.000+ lowongan terverifikasi untuk lulusan.' : 'Career platform with 12,000+ verified jobs for fresh graduates.',
  },
  {
    slug: 'corplex',
    image: imgCorplex,
    category: 'Legaltech',
    title: 'Corplex',
    description: id ? 'Uji tuntas hukum perusahaan di 8 aspek yang berjalan terus menerus.' : 'Continuous legal due diligence across 8 areas of a company.',
  },
  {
    slug: 'ferryshop',
    image: imgFerryshop,
    category: 'E-commerce',
    title: 'Ferryshop',
    description: id ? 'Website, inventori, dan dashboard toko dengan 500+ produk.' : 'Shop website, inventory, and dashboard with 500+ products.',
  },
  {
    slug: 'smks-telematika',
    image: imgTelematika,
    category: id ? 'Pendidikan' : 'Education',
    title: 'SMKS Telematika',
    description: id ? 'Website resmi sekolah dengan PPDB online dan artikel dari CMS.' : 'Official school website with online admissions and a CMS.',
  },
  {
    slug: 'vico-prd-generator',
    image: imgVico,
    category: 'AI Tool',
    title: 'VICO',
    description: id ? 'Generator PRD berbasis AI yang mengubah ide jadi spesifikasi teknis.' : 'AI PRD generator that turns an idea into a technical spec.',
  },
];

const Pill = ({ children }) => (
  <span className="inline-flex self-start rounded-full border border-glass-border bg-bg-elevated px-2.5 py-1 text-[11.5px] font-medium text-text-muted">
    {children}
  </span>
);

function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.slug}`} className="glass-card-interactive group flex flex-col h-full p-2">
      <div className="h-44 overflow-hidden rounded-[13px] bg-bg-elevated">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-col p-4 pt-4">
        <Pill>{project.category}</Pill>
        <h3 className="mt-3 text-[18px] font-medium text-text-primary group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="mt-1.5 text-[14px] text-text-muted leading-relaxed line-clamp-2 min-h-[2lh]">{project.description}</p>
      </div>
    </Link>
  );
}

function FeaturedCard({ project }) {
  return (
    <Link to={`/project/${project.slug}`} className="glass-card-interactive group grid xl:grid-cols-[1.55fr_1fr] gap-2 p-2">
      <div className="aspect-[16/10] overflow-hidden rounded-[13px] bg-bg-elevated">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-5 md:p-8">
        <Pill>{project.category}</Pill>
        <h3 className="mt-4 text-3xl md:text-[38px] font-medium text-text-primary tracking-tight group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="mt-3 text-[14px] md:text-[16px] text-text-muted leading-relaxed line-clamp-2">{project.description}</p>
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
        subtitle={id ? 'Tujuh produk yang saya bangun dan pimpin.' : 'Seven products I built and led.'}
      />

      {/* JagaHukum leads as one large card, the other six sit in a 3 by 2 grid beneath it. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="mb-5"
      >
        <FeaturedCard project={first} />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
