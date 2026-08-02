import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Section, { SectionHeading } from '@/components/Section';
import { stats, type Stat } from '@/data/portfolio';

function AnimatedStat({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(stat.value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  const isFloat = !Number.isInteger(stat.value);
  const display = isFloat ? val.toFixed(2) : Math.round(val).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="glass-card group relative overflow-hidden p-6 text-center"
    >
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <p className="font-display text-4xl font-extrabold gradient-text sm:text-5xl">
        {display}
        <span className="text-2xl sm:text-3xl">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-xs font-medium text-white/55 sm:text-sm">{stat.label}</p>
    </motion.div>
  );
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title={<>Get to know me</>}
        subtitle="A snapshot of who I am, what I do, and what I'm looking for."
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass-card space-y-5 p-7 text-sm leading-relaxed text-white/70 sm:text-base"
        >
          <p>
            I&apos;m <span className="font-semibold text-white">Anjali Sharma</span>, a Third-Year
            Computer Engineering student at{' '}
            <span className="font-semibold text-white">Pune Institute of Computer Technology (PICT)</span>{' '}
            with a CGPA of <span className="font-semibold gradient-text">9.35</span>.
          </p>
          <p>
            I have hands-on experience in Full-Stack Web Development and Machine Learning. I enjoy
            building responsive web applications using React, Node.js, Express.js, and MongoDB while
            developing intelligent ML solutions using Python and Scikit-learn.
          </p>
          <p>
            I continuously improve my skills through projects, hackathons, and solving Data
            Structures &amp; Algorithms problems.
          </p>
          <p>
            I&apos;m actively seeking{' '}
            <span className="font-semibold text-white">Software Development</span>,{' '}
            <span className="font-semibold text-white">Full-Stack Development</span>,{' '}
            <span className="font-semibold text-white">Backend Development</span>, and{' '}
            <span className="font-semibold text-white">Machine Learning</span> internship
            opportunities.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {['Full-Stack', 'Backend', 'ML Engineer', 'SDE'].map((r) => (
              <span key={r} className="chip border-primary/30 text-white/80">{r}</span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <AnimatedStat key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
