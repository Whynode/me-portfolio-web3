import React from 'react';
import Hero from '../components/Hero';
import AboutMe from '../components/AboutMe';
import Experience from '../components/Experience';
import TechStack from '../components/TechStack';
import WorkProcess from '../components/WorkProcess';
import Portfolio from '../components/Portfolio';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const TICKER = ['Claude Code', 'RAG', 'n8n', 'Next.js', 'TypeScript', 'Python', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Docker', 'Git', 'LLM'];

// Tech ticker from the first version, between the hero and the sections.
function TechTicker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="relative py-5 overflow-hidden border-t border-glass-border" aria-hidden>
      <div className="absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-bg-primary to-transparent" />
      <div className="absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-bg-primary to-transparent" />
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="mx-6 text-text-dim text-[12px] font-medium tracking-[0.18em] uppercase flex items-center gap-6">
            {item}
            <span className="w-1 h-1 bg-line-strong" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <TechTicker />
      <AboutMe />
      <Experience />
      <TechStack />
      <WorkProcess />
      <Portfolio />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}
