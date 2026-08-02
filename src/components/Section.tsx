import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-12 text-center md:mb-16"
    >
      <span className="chip mb-4 inline-block uppercase tracking-[0.2em] text-white/50">
        {eyebrow}
      </span>
      <h2 className="section-title text-balance">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-balance text-sm text-white/55 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
