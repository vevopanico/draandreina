import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/testimonials";

export function TestimonialsCarousel({ onOpen }: { onOpen: (index: number) => void }) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const update = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, update]);

  useEffect(() => {
    if (!api || paused || reduced) return;
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 6500);
    return () => window.clearInterval(timer);
  }, [api, paused, reduced]);

  return (
    <div
      className="testimonial-stage"
      role="region"
      aria-label="Depoimentos de pacientes"
      aria-roledescription="carrossel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-viewport" ref={ref}>
        <div className="carousel-track" style={{ marginLeft: 0 }}>
          {testimonials.map((review, index) => (
            <article
              key={review.name}
              style={{ flex: "0 0 100%", minWidth: 0, paddingInline: "8px" }}
              aria-label={`Depoimento de ${review.name}`}
            >
              <div className="testimonial-stars" role="img" aria-label="5 de 5 estrelas">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={15}
                    strokeWidth={1.35}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="testimonial-quote">&ldquo;{review.text}&rdquo;</blockquote>
              <div className="testimonial-meta">
                <strong>{review.name}</strong>
                <span>Avaliação no Google</span>
                <Button
                  type="button"
                  variant="quiet"
                  className="testimonial-original-link"
                  aria-label={`Ver avaliação original de ${review.name}`}
                  onClick={() => onOpen(index)}
                >
                  <Expand size={13} strokeWidth={1.5} aria-hidden="true" />
                  Ver avaliação original
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="testimonial-nav">
        <Button
          type="button"
          variant="quiet"
          size="icon"
          aria-label="Depoimento anterior"
          onClick={() => api?.scrollPrev()}
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
        </Button>

        <div className="testimonial-dots" role="tablist" aria-label="Selecionar depoimento">
          {testimonials.map((review, index) => (
            <button
              key={review.name}
              type="button"
              role="tab"
              aria-selected={selected === index}
              aria-label={`Depoimento ${index + 1} de ${testimonials.length}: ${review.name}`}
              className={`testimonial-dot ${selected === index ? "is-active" : ""}`}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>

        <Button
          type="button"
          variant="quiet"
          size="icon"
          aria-label="Próximo depoimento"
          onClick={() => api?.scrollNext()}
        >
          <ArrowRight size={16} strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  );
}
