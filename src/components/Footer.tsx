import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { contact, navLinks } from '@/data/portfolio';

export default function Footer() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative mt-10 border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <button
              onClick={() => go('#home')}
              className="font-display text-xl font-extrabold tracking-tight"
            >
              <span className="gradient-text">Anjali</span>
              <span className="text-white">.dev</span>
            </button>
            <p className="mt-2 max-w-sm text-sm text-white/45">
              Full-Stack Developer &amp; Machine Learning Engineer. Open to internship
              opportunities.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-sm text-white/55 transition-colors hover:text-white"
              >
                {l.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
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
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-center text-xs text-white/40 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Anjali Sharma. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="text-primary" /> using React + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
