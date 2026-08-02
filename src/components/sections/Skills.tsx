import { motion } from 'framer-motion';
import Section, { SectionHeading } from '@/components/Section';
import { skillGroups } from '@/data/portfolio';

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title={<>My technical toolkit</>}
        subtitle="Technologies and tools I use to design, build, and ship products."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass-card group relative overflow-hidden p-6"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: group.color }}
              />

              <div className="mb-5 flex items-center gap-3">
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border border-white/10"
                  style={{ background: `${group.color}1a` }}
                >
                  <Icon size={24} style={{ color: group.color }} />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => {
                  const SIcon = skill.icon;
                  return (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: gi * 0.08 + si * 0.04 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="chip cursor-default transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      {SIcon && (
                        <SIcon
                          size={14}
                          className="mr-1.5"
                          style={{ color: skill.color ?? '#8B5CF6' }}
                        />
                      )}
                      {skill.name}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
