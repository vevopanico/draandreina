import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/testimonials";

export function TestimonialsCarousel({ onOpen }: { onOpen: (index: number) => void }) {
  const [ref, api] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState<number>(testimonials.length);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const update = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
    setSnapCount(api.scrollSnapList().length);
  }, [api]);

  useEffect(() => {
    if (!api) return;
    update();
    api.on("select", update);
    api.on("reInit", update);
    const onPointerDown = () => setPaused(true);
    const onPointerUp = () => setPaused(false);
    api.on("pointerDown", onPointerDown);
    api.on("pointerUp", onPointerUp);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
      api.off("pointerDown", onPointerDown);
      api.off("pointerUp", onPointerUp);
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
        <div className="testimonial-track">
          {testimonials.map((review, index) => (
            <div key={review.name} className="testimonial-slide">
              <article className="testimonial-card" aria-label={`Depoimento de ${review.name}`}>
                <div className="testimonial-card-top">
                  <Quote
                    className="testimonial-quote-icon"
                    size={20}
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <div className="testimonial-stars" role="img" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={13}
                        strokeWidth={1.35}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="testimonial-quote">&ldquo;{review.text}&rdquo;</blockquote>

                <div className="testimonial-meta">
                  <div>
                    <strong>{review.name}</strong>
                    <span>Avaliação no Google</span>
                  </div>
                  <Button
                    type="button"
                    variant="quiet"
                    className="testimonial-original-link"
                    aria-label={`Ver avaliação original de ${review.name}`}
                    onClick={() => onOpen(index)}
                  >
                    <Expand size={13} strokeWidth={1.5} aria-hidden="true" />
                    Ver original
                  </Button>
                </div>
              </article>
            </div>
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
          {Array.from({ length: snapCount }, (_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={selected === index}
              aria-label={`Slide ${index + 1} de ${snapCount}`}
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
