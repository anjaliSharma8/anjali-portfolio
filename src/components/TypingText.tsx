import { useEffect, useState } from 'react';

export default function TypingText({
  words,
  className = '',
  typingSpeed = 90,
  deletingSpeed = 45,
  pause = 1600,
}: {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pause?: number;
}) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!deleting && sub === words[index].length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && sub === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSub((s) => s + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(t);
  }, [sub, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className={className} aria-live="polite">
      <span className="gradient-text">{words[index].substring(0, sub)}</span>
      <span className="ml-0.5 inline-block w-[3px] animate-blink bg-accent align-middle" style={{ height: '1em' }} />
    </span>
  );
}
