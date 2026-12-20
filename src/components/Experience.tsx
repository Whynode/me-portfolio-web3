import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import SectionHeader from './SectionHeader';

import { getExperience } from '../data/experience';

export default function Experience() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  return (
    <section id="experience" className="rail-section">
      <SectionHeader
        title={id ? 'Perjalanan' : 'Career'}
        accent={id ? 'Karier' : 'Journey'}
        subtitle={id ? 'Dari web developer sampai AI engineer dan pemimpin proyek.' : 'From web developer to AI engineer and project lead.'}
      />

      {/* Three columns: period left of the line, the line and dot, then the role aligned with the dot.
          The details sit in a soft gradient panel instead of a boxed card. */}
      <ol className="max-w-5xl mx-auto">
        {getExperience(id).map((r, i, all) => {
          const first = i === 0;
          const last = i === all.length - 1;
          return (
            <motion.li
              key={r.role + r.org}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="grid grid-cols-[15px_1fr] md:grid-cols-[118px_15px_1fr] xl:grid-cols-[170px_15px_1fr] gap-x-5 xl:gap-x-6"
            >
              <p className="hidden md:block pt-[5px] text-right text-[13px] text-text-dim tabular-nums">{r.period}</p>

              <div className="relative" aria-hidden>
                <span className={`absolute left-[7px] w-px bg-glass-border ${first ? 'top-[12px]' : 'top-0'} ${last ? 'h-[12px]' : 'bottom-0'}`} />
                <span className="relative mt-[5px] w-[15px] h-[15px] rounded-full bg-bg-primary border border-line-strong flex items-center justify-center">
                  <span className="w-[5px] h-[5px] rounded-full bg-accent" />
                </span>
              </div>

              <div className={last ? '' : 'pb-10'}>
                <h3 className="text-[17px] leading-[26px] font-medium text-text-primary">{r.role}</h3>
                <p className="md:hidden text-[13px] text-text-dim tabular-nums">{r.period}</p>
                <div
                  className="mt-3 rounded-2xl p-4 xl:p-5"
                  style={{ background: 'linear-gradient(90deg, color-mix(in oklab, var(--accent) 9%, transparent), transparent 85%)' }}
                >
                  <p className="text-[14px] text-text-primary">{r.org}</p>
                  <ul className="mt-3 space-y-2.5">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-[9px] w-1.5 h-1.5 rounded-[2px] bg-accent shrink-0" aria-hidden />
                        <span className="text-[14px] xl:text-[14.5px] text-text-muted leading-relaxed text-justify">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
