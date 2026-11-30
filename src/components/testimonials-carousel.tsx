import { Expand, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { testimonials } from '@/lib/testimonials';

export function TestimonialsCarousel({ onOpen }: { onOpen: (index: number) => void }) {
  return <div className="testimonials-grid" role="list" aria-label="Depoimentos de pacientes">
    {testimonials.map((review, index) => <article role="listitem" className="testimonial-card" key={review.name} aria-label={`Depoimento de ${review.name}`}>
      <header className="testimonial-header">
        <span className="testimonial-avatar" aria-hidden="true">{review.initials}</span>
        <div className="testimonial-person"><strong>{review.name}</strong><span>Avaliação no Google</span></div>
        <Button variant="ghost" size="icon" className="testimonial-original" title="Ver avaliação original" aria-label={`Ver avaliação original de ${review.name}`} onClick={() => onOpen(index)}><Expand size={16} /></Button>
      </header>
      <div className="testimonial-stars" role="img" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}</div>
      <p className="testimonial-text">{review.text}</p>
    </article>)}
  </div>;
}
