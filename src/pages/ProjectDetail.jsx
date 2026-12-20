import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { useLanguage } from '../components/Navbar';
import { useSmartJustify } from '../hooks/useSmartJustify';
import { getProjects, projectKeys, GALLERY_SIZE, galleryImage, galleryThumb, techNote } from '../data/projects';

// Justified paragraph whose last line only stretches when it is nearly full.
function JustifiedText({ className, children, deps }) {
  const ref = useSmartJustify(deps);
  return <p ref={ref} className={className}>{children}</p>;
}

// Marketplace style gallery: one large view, a single row of ten thumbnails underneath (swipeable on phones).
function Gallery({ slug, title, isId }) {
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [slug]);

  return (
    <div>
      <div className="glass-card p-2">
        <img
          src={galleryImage(slug, active)}
          alt={`${title}, ${isId ? 'tampilan' : 'view'} ${active + 1}`}
          className="w-full aspect-[16/10] object-cover object-top rounded-[13px] bg-bg-elevated"
        />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-10 md:overflow-visible md:pb-0">
        {Array.from({ length: GALLERY_SIZE }, (_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`${isId ? 'Tampilkan gambar' : 'Show image'} ${i + 1}`}
            aria-current={i === active}
            className={`shrink-0 w-24 md:w-auto overflow-hidden rounded-[8px] border transition cursor-pointer ${
              i === active ? 'border-line-strong opacity-100' : 'border-glass-border opacity-55 hover:opacity-90'
            }`}
          >
            <img src={galleryThumb(slug, i)} alt="" loading="lazy" className="w-full aspect-[16/10] object-cover object-top bg-bg-elevated" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const db = getProjects(lang);
  const key = db[id] ? id : projectKeys[0];
  const project = db[key];
  const idx = projectKeys.indexOf(key);
  const prev = idx > 0 ? projectKeys[idx - 1] : null;
  const next = idx < projectKeys.length - 1 ? projectKeys[idx + 1] : null;
  // Show the bare domain as the link text, unless it is a long hosting address.
  const host = project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, '') : '';
  const siteLabel = host.length > 24 ? (isId ? 'Kunjungi situs' : 'Visit site') : host;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const H = ({ children }) => <h2 className="text-[19px] font-medium text-text-primary mb-5">{children}</h2>;

  return (
    <>
      <section className="relative px-6 md:px-12 pt-28 pb-16">
        <Link to="/#portfolio" className="inline-flex items-center gap-2 text-[14px] text-text-muted hover:text-text-primary transition-colors">
          <span aria-hidden>←</span> {isId ? 'Kembali ke portofolio' : 'Back to portfolio'}
        </Link>

        <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-10 mb-10">
          {/* Quiet header: title, one muted meta line, and the site as a light text link. */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-x-8 gap-y-4">
            <div>
              <h1 className="text-4xl md:text-[52px] font-medium text-text-primary tracking-[-0.035em] leading-[1.05]">{project.title}</h1>
              <p className="mt-3 text-[15px] text-text-muted">
                {project.role}<span className="mx-2.5 text-text-dim" aria-hidden>·</span>{project.date}
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[15px] text-accent hover:opacity-80 transition-opacity"
                aria-label={`${isId ? 'Kunjungi' : 'Visit'} ${host}`}
              >
                {siteLabel}
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            )}
          </div>
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
          <Gallery slug={key} title={project.title} isId={isId} />
        </motion.div>
      </section>

      {/* Overview in the About style: one dense justified block. */}
      <section className="rail-section">
        <JustifiedText deps={[key, lang]} className="text-[18px] md:text-[30px] leading-[1.42] font-medium tracking-[-0.02em] text-text-muted text-justify">
          {project.overview}
        </JustifiedText>
      </section>

      {/* One column: features, then technology, then the problem and solution pair. */}
      <section className="rail-section space-y-16">
        <div>
          <H>{isId ? 'Fitur utama' : 'Key features'}</H>
          <ul className="border-t border-glass-border">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-3.5 py-3.5 border-b border-glass-border text-[15.5px] text-text-primary">
                <span className="w-1.5 h-1.5 rounded-[2px] bg-accent shrink-0" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <H>{isId ? 'Teknologi' : 'Technology'}</H>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.techStack.map((t) => (
              <div key={t} className="glass-card p-5">
                <dt className="text-[15.5px] font-medium text-text-primary">{t}</dt>
                {techNote(t, isId) && <dd className="mt-1 text-[14px] text-text-muted">{techNote(t, isId)}</dd>}
              </div>
            ))}
          </dl>
        </div>

        <div>
          <H>{isId ? 'Tantangan' : 'Challenge'}</H>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              [isId ? 'Masalah' : 'Problem', project.problem],
              [isId ? 'Solusi' : 'Solution', project.solution],
            ].map(([label, text]) => (
              <div key={label} className="glass-card p-6">
                <p className="text-[13px] font-medium text-accent">{label}</p>
                <JustifiedText deps={[key, lang]} className="mt-2.5 text-[15px] text-text-muted leading-relaxed text-justify">{text}</JustifiedText>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="rail-section !py-10 flex justify-between gap-6">
        {prev ? (
          <Link to={`/project/${prev}`} className="group">
            <span className="block text-[13px] text-text-dim">{isId ? 'Sebelumnya' : 'Previous'}</span>
            <span className="text-[17px] text-text-primary group-hover:text-accent transition-colors">← {db[prev].title}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/project/${next}`} className="group text-right">
            <span className="block text-[13px] text-text-dim">{isId ? 'Selanjutnya' : 'Next'}</span>
            <span className="text-[17px] text-text-primary group-hover:text-accent transition-colors">{db[next].title} →</span>
          </Link>
        ) : <span />}
      </nav>
      <Footer />
    </>
  );
}
