import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './Navbar';
import profileImg from '../assets/images/profile-avatar.jpg';

const ease = [0.2, 0.8, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease },
});

export default function Hero() {
  const { lang } = useLanguage();
  const id = lang === 'id';

  const stats = [
    { num: '880K+', label: id ? 'Dokumen hukum terindeks' : 'Legal documents indexed' },
    { num: '12K+', label: id ? 'Lowongan aktif' : 'Active job listings' },
    { num: '5', label: id ? 'Produk dibangun dan dipimpin' : 'Products built and led' },
  ];

  return (
    <section id="home" className="relative px-6 md:px-12 pt-32 pb-20 lg:pt-36 lg:pb-24 lg:min-h-[100svh] flex items-center">
      <div className="w-full grid lg:grid-cols-[1fr_340px] gap-14 lg:gap-16 items-center">
        <div>
          <motion.p {...rise(0.1)} className="eyebrow">
            Arya Suhendra
          </motion.p>

          {/* Two lines on tablet and up: each half is its own block. */}
          <motion.h1 {...rise(0.18)} className="text-[40px] md:text-[52px] lg:text-[56px] font-medium text-text-primary leading-[1.08] tracking-[-0.035em]">
            <span className="md:block md:whitespace-nowrap">{id ? 'Membangun produk AI ' : 'Building AI products '}</span>
            <span className="md:block md:whitespace-nowrap text-text-dim">{id ? 'yang dipakai orang.' : 'people actually use.'}</span>
          </motion.h1>

          <motion.p {...rise(0.28)} className="mt-6 text-[17px] text-text-muted leading-relaxed max-w-[600px]">
            {id
              ? 'AI Engineer, Full Stack Developer, dan Technical Project Manager yang membangun produk AI untuk hukum dan karier, dari ide sampai dipakai.'
              : 'AI Engineer, Full Stack Developer, and Technical Project Manager building AI products for law and careers, from idea to real use.'}
          </motion.p>

          <motion.div {...rise(0.38)} className="mt-9 flex flex-wrap gap-3">
            <a href="#portfolio" className="btn-primary">
              {id ? 'Lihat proyek' : 'View projects'}
            </a>
            <a href="/CV_Arya_Suhendra.pdf" download className="btn-secondary">
              {id ? 'Unduh CV' : 'Download CV'}
            </a>
          </motion.div>

          {/* Plain figures, like the first version. */}
          <motion.dl {...rise(0.48)} className="mt-12 pt-7 border-t border-glass-border flex flex-wrap gap-x-10 gap-y-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[13px] text-text-muted">{s.label}</dt>
                <dd className="text-3xl md:text-[34px] font-medium text-text-primary tracking-tight">{s.num}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.9, ease }}
          className="relative mx-auto w-full max-w-[360px]"
        >
          <div className="glass-card p-2.5 rounded-[30px]">
            <img
              src={profileImg}
              alt="Arya Suhendra"
              className="w-full aspect-[4/5] object-cover object-top rounded-[22px]"
            />
          </div>
          <div className="glass-strong absolute -bottom-5 left-5 right-5 md:-left-8 md:right-auto px-5 py-3.5 rounded-2xl border border-glass-border">
            <div className="text-[15px] font-semibold text-text-primary">AI Engineer</div>
            <div className="text-[13px] text-text-muted">Full Stack Developer · Technical PM</div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
