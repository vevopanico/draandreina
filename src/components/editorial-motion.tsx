import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const editorialEase = [0.22, 1, 0.36, 1] as const;
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : 1, delay, ease: editorialEase }}>{children}</motion.div>;
}
export function HeroPhoto({ src, mobileSrc }: { src: string; mobileSrc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  return <motion.div ref={ref} className="hero-media" style={desktop && !reduced ? { y } : {}}><picture><source media="(min-width:1024px)" srcSet={src} /><motion.img src={mobileSrc} alt="Dra. Andreina Dawila em fotografia profissional" className="hero-image" decoding="async" fetchPriority="high" initial={reduced ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 1.6, ease: editorialEase }} /></picture></motion.div>;
}
export function TitleLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return <span className="title-mask"><motion.span initial={reduced ? false : { y: '100%', opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1, delay, ease: editorialEase }}>{children}</motion.span></span>;
}