import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal, editorialEase } from '@/components/editorial-motion';
import { visibleResultCount } from '@/lib/gallery';

export type GalleryImage = { src: string; title: string; alt: string };
function ImageItem({ image, onOpen, index, review = false }: { image: GalleryImage; onOpen: (index: number) => void; index: number; review?: boolean }) {
  const reduced = useReducedMotion();
  return <Button variant="image" aria-label={review ? `Ampliar avaliação ${index + 1}` : index === 0 ? 'Ampliar resultado antes e depois' : `Ampliar resultado ${index + 1} antes e depois`} onClick={() => onOpen(index)}><motion.img src={image.src} alt={image.alt} className={review ? 'review-image' : 'result-image'} loading="lazy" decoding="async" initial={reduced ? false : { opacity: 0, scale: 1.04 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.4, ease: editorialEase }} /><span className="expand-icon"><Expand size={16} /></span></Button>;
}
function Carousel({ images, onOpen, review = false }: { images: GalleryImage[]; onOpen: (index: number) => void; review?: boolean }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false });
  const [selected, setSelected] = useState(0);
  const [canNext, setCanNext] = useState(true);
  const update = useCallback(() => { if (!api) return; setSelected(api.selectedScrollSnap()); setCanNext(api.canScrollNext()); }, [api]);
  useEffect(() => { if (!api) return; update(); api.on('select', update); api.on('reInit', update); return () => { api.off('select', update); api.off('reInit', update); }; }, [api, update]);
  return <div className={review ? 'review-carousel' : 'results-carousel'} role="region" aria-label={review ? 'Avaliações de pacientes' : 'Resultados reais'} aria-roledescription="carrossel"><div className="carousel-viewport" ref={ref}><div className="carousel-track">{images.map((image, index) => <div className="carousel-slide" key={image.src}><div className={review ? 'review-frame' : 'gallery-result'}><ImageItem image={image} onOpen={onOpen} index={index} review={review} />{!review && <div className="result-caption"><span>RESULTADO {String(index + 1).padStart(2, '0')}</span><span>ANTES & DEPOIS</span></div>}</div></div>)}</div></div><div className="carousel-controls"><span aria-live="polite">{String(selected + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span><div><Button variant="quiet" size="icon" aria-label={review ? 'Avaliação anterior' : 'Resultado anterior'} disabled={selected === 0} onClick={() => api?.scrollPrev()}><ArrowLeft /></Button><Button variant="quiet" size="icon" aria-label={review ? 'Próxima avaliação' : 'Próximo resultado'} disabled={!canNext} onClick={() => api?.scrollNext()}><ArrowRight /></Button></div></div></div>;
}
export function ResultsGallery({ images, onOpen }: { images: GalleryImage[]; onOpen: (index: number) => void }) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const count = visibleResultCount(images.length, expanded);
  return <div className="shell gallery-shell"><div className="desktop-results"><div className="results-gallery">{images.slice(1, 6).map((image, index) => <Reveal key={image.src} delay={index * 0.1}><figure className="gallery-result"><ImageItem image={image} index={index + 1} onOpen={onOpen} /><figcaption className="result-caption"><span>RESULTADO {String(index + 2).padStart(2, '0')}</span><span>ANTES & DEPOIS</span></figcaption></figure></Reveal>)}</div><AnimatePresence initial={false}>{expanded && <motion.div className="expanded-results" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.6, ease: editorialEase }}><div className="results-gallery">{images.slice(6, count).map((image, index) => <Reveal key={image.src} delay={index * 0.1}><figure className="gallery-result"><ImageItem image={image} index={index + 6} onOpen={onOpen} /><figcaption className="result-caption"><span>RESULTADO {String(index + 7).padStart(2, '0')}</span><span>ANTES & DEPOIS</span></figcaption></figure></Reveal>)}</div></motion.div>}</AnimatePresence><div className="gallery-expand"><Button variant="quiet" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos resultados' : 'Ver todos os resultados'}{expanded ? <Minus /> : <Plus />}</Button></div></div><div className="mobile-results"><Carousel images={images} onOpen={onOpen} /></div></div>;
}
export function ReviewCarousel({ images, onOpen }: { images: GalleryImage[]; onOpen: (index: number) => void }) {
  return <Carousel images={images} onOpen={onOpen} review />;
}