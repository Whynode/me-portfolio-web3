import React from 'react';
import { motion } from 'framer-motion';

// Same structure as the first version: small label, two tone title, centered subtitle.
export default function SectionHeader({ eyebrow, title, accent, subtitle }: { eyebrow?: string; title: string; accent?: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="mb-14 max-w-3xl mx-auto text-center"
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-3xl md:text-[44px] md:leading-[1.1] font-medium text-text-primary">
        {title}{accent && <> <span className="text-accent">{accent}</span></>}
      </h2>
      {subtitle && <p className="mt-4 text-[17px] leading-relaxed text-text-muted max-w-2xl mx-auto">{subtitle}</p>}
    </motion.div>
  );
}
