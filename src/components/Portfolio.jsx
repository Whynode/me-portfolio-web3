import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

import { getProjects, projectKeys, galleryImage } from '../data/projects';

// Cards stay short on purpose: category, name, a two line summary. Everything else lives on the detail page.
const projects = (lang) => {
  const db = getProjects(lang);
  return projectKeys.map((slug) => ({ slug, image: galleryImage(slug, 0), ...db[slug], description: db[slug].summary }));
};

const Pill = ({ children }) => (
  <span className="inline-flex self-start rounded-full border border-glass-border bg-bg-elevated px-2.5 py-1 text-[11.5px] font-medium text-text-muted">
    {children}
  </span>
);

function ProjectCard({ project, wide }) {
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
        <p className="mt-1.5 text-[14px] text-text-muted leading-relaxed line-clamp-2 min-h-[2lh]">
          {wide && project.summaryWide ? (
            <><span className="lg:hidden">{project.description}</span><span className="hidden lg:inline">{project.summaryWide}</span></>
          ) : project.description}
        </p>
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
  const [first, ...rest] = projects(lang);

  return (
    <section id="portfolio" className="rail-section">
      <SectionHeader
        title={id ? 'Karya &' : 'Portfolio &'}
        accent={id ? 'Portofolio' : 'Works'}
        subtitle={id ? 'Sembilan produk yang saya bangun dan pimpin.' : 'Nine products I built and led.'}
      />

      {/* JagaHukum leads as one large card, the rest sit in full rows beneath it. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="mb-5"
      >
        <FeaturedCard project={first} />
      </motion.div>

      {/* Six column grid: cards take two columns, a short last row of two takes three each, so every row is full. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        {rest.map((p, i) => {
          const lastPair = rest.length % 3 === 2 && i >= rest.length - 2;
          return (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 3) * 0.07, duration: 0.5 }}
              className={lastPair ? 'lg:col-span-3' : 'lg:col-span-2'}
            >
              <ProjectCard project={p} wide={lastPair} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
