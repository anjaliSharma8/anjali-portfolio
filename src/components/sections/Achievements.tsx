import { motion } from 'framer-motion';
import { Award, Camera, Code2, Star, Trophy, Users } from 'lucide-react';
import Section, { SectionHeading } from '@/components/Section';
import { achievements } from '@/data/portfolio';

const iconMap: Record<string, typeof Code2> = {
  code: Code2,
  trophy: Trophy,
  users: Users,
  star: Star,
  camera: Camera,
};

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Achievements"
        title={<>Milestones & recognition</>}
        subtitle="Highlights from my academic and extracurricular journey."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = iconMap[a.icon] ?? Award;
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card group relative overflow-hidden p-6"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:bg-primary/20" />
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-base font-bold leading-snug text-white">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{a.description}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
