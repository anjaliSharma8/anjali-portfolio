import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import Section, { SectionHeading } from '@/components/Section';
import { projects, type Project } from '@/data/portfolio';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] as const }}
      whileHover={{ y: -8 }}
      className="glass-card group flex flex-col overflow-hidden"
    >
      {/* image placeholder */}
      <div className="relative h-44 overflow-hidden sm:h-52">
        <div
          className="absolute inset-0 animate-gradientShift bg-[length:200%_200%] opacity-80"
          style={{
            background: `linear-gradient(120deg, ${project.accent}33, ${project.accent}66, #6366F133, ${project.accent}55)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.25) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-bg/40 backdrop-blur-md transition-transform duration-500 group-hover:scale-110"
          >
            <Star size={26} style={{ color: project.accent }} />
          </div>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="chip border-white/15 bg-bg/50 text-white/80">
            Project {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{project.description}</p>

        <div className="mt-4">
          <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/40">
            Key Features
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.features.map((f) => (
              <span key={f} className="chip text-[0.7rem]">{f}</span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/40">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="chip border-primary/25 bg-primary/10 text-white/85"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-btn !px-5 !py-2.5"
            >
              <ArrowUpRight size={16} /> Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-btn !px-5 !py-2.5"
          >
            <Github size={16} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title={<>Things I&apos;ve built</>}
        subtitle="A selection of full-stack and machine learning projects that showcase my work."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
