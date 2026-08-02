import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import Section, { SectionHeading } from '@/components/Section';

const coursework = [
  'Data Structures',
  'Algorithms',
  'Operating Systems',
  'Database Management Systems',
  'Computer Organization',
  'Object Oriented Programming',
];

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title={<>Academic background</>}
        subtitle="Where I built my foundations in computer science."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="glass-card relative overflow-hidden p-7 sm:p-10"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-secondary/15 blur-[120px]" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Pune Institute of Computer Technology
                </h3>
                <p className="flex items-center gap-1.5 text-sm text-white/50">
                  <MapPin size={14} /> Pune, Maharashtra, India
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-white/70">
              <p>
                <span className="text-white/45">Degree: </span>
                Bachelor of Technology
              </p>
              <p>
                <span className="text-white/45">Field: </span>
                Computer Engineering
              </p>
              <p>
                <span className="text-white/45">CGPA: </span>
                <span className="font-semibold gradient-text">9.35 / 10</span>
              </p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/40">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {coursework.map((c, i) => (
                <motion.span
                  key={c}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  whileHover={{ y: -2 }}
                  className="chip hover:border-primary/30 hover:text-white"
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
