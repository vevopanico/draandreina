import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/editorial-motion";

export type GalleryImage = { src: string; title: string; alt: string };

function ImageItem({
  image,
  onOpen,
  index,
}: {
  image: GalleryImage;
  onOpen: (index: number) => void;
  index: number;
}) {
  return (
    <Button
      variant="image"
      aria-label={
        index === 0
          ? "Ampliar resultado antes e depois"
          : `Ampliar resultado ${index + 1} antes e depois`
      }
      onClick={() => onOpen(index)}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={900}
        height={900}
        className="result-image"
        loading="lazy"
        decoding="async"
      />
      <span className="expand-icon" aria-hidden="true">
        <Expand size={15} strokeWidth={1.5} />
      </span>
    </Button>
  );
}

export function ResultsGallery({
  images,
  onOpen,
}: {
  images: GalleryImage[];
  onOpen: (index: number) => void;
}) {
  const [ref, api] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!api) return;
    setSelected(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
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

  return (
    <Reveal className="shell gallery-shell">
      <div
        className="results-carousel"
        role="region"
        aria-label="Galeria de resultados reais"
        aria-roledescription="carrossel"
      >
        <div className="carousel-viewport" ref={ref}>
          <div className="carousel-track">
            {images.map((image, index) => (
              <div className="carousel-slide" key={image.src}>
                <figure className="gallery-result">
                  <ImageItem image={image} onOpen={onOpen} index={index} />
                  <figcaption className="result-caption">
                    <span>RESULTADO {String(index + 1).padStart(2, "0")}</span>
                    <span>ANTES &amp; DEPOIS</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <span className="carousel-counter" aria-live="polite">
            {String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
          <div className="carousel-arrows">
            <Button
              type="button"
              variant="quiet"
              size="icon"
              aria-label="Resultado anterior"
              disabled={!canPrev}
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </Button>
            <Button
              type="button"
              variant="quiet"
              size="icon"
              aria-label="Próximo resultado"
              disabled={!canNext}
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
