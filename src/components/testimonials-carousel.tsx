import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Expand, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { testimonials } from '@/lib/testimonials';

function Testimonial({ review, index, onOpen }: { review: (typeof testimonials)[number]; index: number; onOpen: (index: number) => void }) {
  const [expanded, setExpanded] = useState(false);
  return <article className="testimonial-card" aria-label={`Depoimento de ${review.name}`}>
    <header className="testimonial-header">
      <span className="testimonial-avatar" aria-hidden="true">{review.initials}</span>
      <div className="testimonial-person"><strong>{review.name}</strong><span>Publicado no Google</span></div>
      <span className="testimonial-google" aria-label="Google" title="Publicado no Google">G</span>
    </header>
    <div className="testimonial-stars" role="img" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill="currentColor" aria-hidden="true" />)}</div>
    <p id={`depoimento-${index}`} className={`testimonial-text ${expanded ? 'testimonial-expanded' : ''}`}>{review.text}</p>
    <div className="testimonial-actions">
      <Button variant="quiet" className="testimonial-read-more" aria-expanded={expanded} aria-controls={`depoimento-${index}`} onClick={() => setExpanded(!expanded)}>{expanded ? 'Esconder' : 'Leia mais'}</Button>
      <Button variant="ghost" size="icon" className="testimonial-original" title="Ver avaliação original" aria-label={`Ver avaliação original de ${review.name}`} onClick={() => onOpen(index)}><Expand size={16} /></Button>
    </div>
  </article>;
}

export function TestimonialsCarousel({ onOpen }: { onOpen: (index: number) => void }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [selected, setSelected] = useState(0);
  const update = useCallback(() => {
    if (!api) return;
    setCanPrev(api.canScrollPrev()); setCanNext(api.canScrollNext()); setSelected(api.selectedScrollSnap());
  }, [api]);
  useEffect(() => {
    if (!api) return;
    update(); api.on('select', update); api.on('reInit', update);
    return () => { api.off('select', update); api.off('reInit', update); };
  }, [api, update]);
  return <div className="testimonials-carousel" role="region" aria-label="Depoimentos de pacientes" aria-roledescription="carrossel">
    <Button variant="ghost" size="icon" className="testimonial-arrow testimonial-prev" aria-label="Depoimento anterior" disabled={!canPrev} onClick={() => api?.scrollPrev()}><ChevronLeft /></Button>
    <div className="carousel-viewport" ref={ref}><div className="testimonials-track">{testimonials.map((review, index) => <div className="testimonial-slide" key={review.name}><Testimonial review={review} index={index} onOpen={onOpen} /></div>)}</div></div>
    <Button variant="ghost" size="icon" className="testimonial-arrow testimonial-next" aria-label="Próximo depoimento" disabled={!canNext} onClick={() => api?.scrollNext()}><ChevronRight /></Button>
    <span className="testimonial-status" aria-live="polite">{String(selected + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
  </div>;
}