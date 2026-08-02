import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Section, { SectionHeading } from '@/components/Section';
import { contact } from '@/data/portfolio';

const items = [
  {
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: Mail,
    color: '#6366F1',
  },
  {
    label: 'Phone',
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, '')}`,
    icon: Phone,
    color: '#06B6D4',
  },
  {
    label: 'GitHub',
    value: 'github.com/anjaliSharma8',
    href: contact.github,
    icon: FaGithub,
    color: '#FFFFFF',
  },
  {
    label: 'LinkedIn',
    value: 'in/anjali-sharma',
    href: contact.linkedin,
    icon: FaLinkedin,
    color: '#0A66C2',
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title={<>Let&apos;s work together</>}
        subtitle="I'm actively seeking internship opportunities — reach out and let's connect."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card group flex items-center gap-5 p-6 transition-colors hover:border-white/20"
            >
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10"
                style={{ background: `${item.color}1a` }}
              >
                <Icon size={24} style={{ color: item.color }} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  {item.label}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-white/85 group-hover:text-white sm:text-base">
                  {item.value}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-10 text-center"
      >
        <a href={`mailto:${contact.email}`} className="gradient-btn">
          <Mail size={18} /> Send me an email
        </a>
      </motion.div>
    </Section>
  );
}
