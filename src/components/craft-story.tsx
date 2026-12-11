'use client';

import { motion } from 'motion/react';
import { KritarraLockup } from './logo';
import { sectionEase, useSectionMotion } from './section-motion';

export function CraftStory() {
  const { ref, reduce } = useSectionMotion();

  return <section ref={ref} className="craft-story craft-editorial" id="details" aria-labelledby="details-heading" data-section-motion={reduce ? 'static' : 'static'}>
    {/* A single line from the Kritarra lookbook, set over a solid burgundy screen. */}
    <motion.figure className="craft-quote" initial={false} whileInView={reduce ? {} : { opacity: [0, 1], y: [18, 0] }} viewport={{ once: true, amount: .4 }} transition={{ duration: 1, ease: sectionEase }}>
      <blockquote>
        <p id="details-heading">&ldquo;The rarest luxury today is not recognition, but individuality.&rdquo;</p>
      </blockquote>
      <figcaption><KritarraLockup className="craft-quote-signature" title="Kritarra" /></figcaption>
    </motion.figure>
  </section>;
}
