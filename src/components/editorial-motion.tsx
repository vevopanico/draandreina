import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export const editorialEase = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reduced ? 0 : 0.72, delay, ease: editorialEase }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <span className={`title-mask ${className}`}>
      <motion.span
        initial={reduced ? false : { y: "100%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: reduced ? 0 : 0.8, delay, ease: editorialEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroPhoto({ src, mobileSrc }: { src: string; mobileSrc: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="hero-media">
      <picture>
        <source media="(min-width:1024px)" srcSet={src} />
        <motion.img
          src={mobileSrc}
          alt="Dra. Andreina Dawila em fotografia editorial no consultório"
          className="hero-image"
          width={1600}
          height={1067}
          decoding="async"
          fetchPriority="high"
          initial={reduced ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: { duration: reduced ? 0 : 1.1, ease: "easeOut" },
            scale: { duration: reduced ? 0 : 8, ease: "easeOut" },
          }}
        />
      </picture>
    </div>
  );
}

export function TitleLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="title-mask">
      <motion.span
        initial={reduced ? false : { y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.85, delay, ease: editorialEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ArchedParallax({
  src,
  alt,
  className = "",
  width = 900,
  height = 1125,
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div ref={ref} className={`arch-frame ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="arch-photo"
        loading="lazy"
        decoding="async"
        style={desktop && !reduced ? { y } : undefined}
      />
    </div>
  );
}

export function ScrollLine({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      initial={reduced ? false : { scaleX: 0, scaleY: 0 }}
      whileInView={{ scaleX: 1, scaleY: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduced ? 0 : 1.1, ease: editorialEase }}
    />
  );
}
