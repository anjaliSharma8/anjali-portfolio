import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import TypingText from '@/components/TypingText';
import { contact, typingRoles } from '@/data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 sm:px-8"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-[140px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center lg:text-left">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-white/50"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="gradient-text">Anjali</span>{' '}
            <span className="text-white">Sharma</span>
          </motion.h1>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-4 h-9 font-mono text-lg font-medium sm:text-xl md:h-11 md:text-2xl"
          >
            <TypingText words={typingRoles} />
          </motion.div>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-5 max-w-xl text-balance text-sm leading-relaxed text-white/60 sm:text-base lg:mx-0"
          >
            I build scalable web applications and intelligent machine learning solutions that solve
            real-world problems. Passionate about clean code, modern web technologies, and
            transforming data into impactful products.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a href="#projects" className="gradient-btn">
              <FolderGit2 size={18} /> View Projects
            </a>
            <a href={contact.resume} download className="ghost-btn">
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className="ghost-btn">
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex items-center justify-center gap-4 lg:justify-start"
          >
            {[
              { href: contact.github, icon: FaGithub, label: 'GitHub' },
              { href: contact.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
              { href: `mailto:${contact.email}`, icon: SiGmail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-white"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Visual panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 animate-float rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 blur-2xl" />
            <div className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-[2.5rem] p-8">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>

              <div className="space-y-3 font-mono text-xs leading-relaxed text-white/70">
                <p><span className="text-accent">const</span> anjali = {'{'}</p>
                <p className="pl-4">role: <span className="text-primary">'SDE'</span>,</p>
                <p className="pl-4">edu: <span className="text-primary">'PICT'</span>,</p>
                <p className="pl-4">cgpa: <span className="text-secondary">9.35</span>,</p>
                <p className="pl-4">stack: [<span className="text-accent">'React'</span>, <span className="text-accent">'Node'</span>, <span className="text-accent">'ML'</span>],</p>
                <p className="pl-4">open_to_work: <span className="text-secondary">true</span>,</p>
                <p>{'}'}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Python', 'MongoDB', 'ML'].map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 sm:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
