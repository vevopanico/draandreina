import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal, HeroPhoto, TitleLine, editorialEase } from '@/components/editorial-motion';
import { ResultsGallery, ReviewCarousel, type GalleryImage } from '@/components/clinic-gallery';
import { ArrowUpRight, ArrowDown, Menu, X, MapPin, Phone, Expand, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { clinic, whatsappUrl, directionsUrl, mapUrl } from '@/lib/clinic';
import hero from '@/assets/andreina-editorial.jpg.asset.json';
import about from '@/assets/about.jpg.asset.json';
import result from '@/assets/result.jpg.asset.json';
import result2 from '@/assets/result2.jpg.asset.json';
import result3 from '@/assets/result3.jpg.asset.json';
import result4 from '@/assets/result4.jpg.asset.json';
import result5 from '@/assets/result5.jpg.asset.json';
import result6 from '@/assets/result6.jpg.asset.json';
import result7 from '@/assets/result7.jpg.asset.json';
import result8 from '@/assets/result8.jpg.asset.json';
import result9 from '@/assets/result9.jpg.asset.json';
import result10 from '@/assets/result10.jpg.asset.json';
import result11 from '@/assets/result11.jpg.asset.json';
import appointment from '@/assets/appointment.jpg.asset.json';
import fullface from '@/assets/fullface.jpg.asset.json';
import review1 from '@/assets/review1.jpg.asset.json';
import review2 from '@/assets/review2.jpg.asset.json';
import review3 from '@/assets/review3.jpg.asset.json';
import review4 from '@/assets/review4.jpg.asset.json';
import review5 from '@/assets/review5.jpg.asset.json';

const pageDescription = 'Odontologia estética, harmonização facial e planejamento estético personalizado com a Dra. Andreina Dawila em Sinop, MT. Agende sua avaliação.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Dra. Andreina Dawila | Odontologia Estética & Harmonização Facial' },
    { name: 'description', content: pageDescription },
    { property: 'og:title', content: 'Dra. Andreina Dawila | Beleza, equilíbrio e naturalidade' },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const nav = [['Início', 'inicio'], ['Sobre', 'sobre'], ['Tratamentos', 'tratamentos'], ['Resultados', 'resultados'], ['Contato', 'contato']] as const;
const treatments = [
  { name: 'Estética Dental', description: 'Cuidados voltados à estética do sorriso, buscando harmonia, proporção e naturalidade.', procedures: ['Facetas de resina', 'Lentes em porcelana', 'Clareamento dental', 'Planejamento estético do sorriso'] },
  { name: 'Harmonização Facial', description: 'Procedimentos estéticos que buscam equilíbrio e valorização dos traços individuais.', procedures: ['Preenchimento labial', 'Preenchimento de olheiras e sulcos', 'Rinomodelação', 'Bioestimuladores', 'Toxina botulínica', 'Protocolos personalizados'] },
  { name: 'Planejamento Full Face', description: 'Uma abordagem integrada que considera a harmonia facial como um todo.', procedures: [] },
];
const care = [
  ['Olhar individualizado', 'Cada paciente possui características e necessidades próprias.'],
  ['Planejamento personalizado', 'Os procedimentos são considerados de acordo com os objetivos de cada pessoa.'],
  ['Valorização da naturalidade', 'A proposta é buscar equilíbrio e harmonia, respeitando os traços individuais.'],
  ['Atenção aos detalhes', 'Uma experiência pautada pelo cuidado, atenção e planejamento.'],
];
const reviews = [review1, review2, review3, review4, review5];
const additionalResults = [result2, result3, result4, result5, result6, result7, result8, result9, result10, result11];
const resultImages: GalleryImage[] = [result, ...additionalResults].map((image, index) => ({ src: image.url, title: index === 0 ? 'Resultado — antes e depois' : `Resultado ${String(index + 1).padStart(2, '0')} — comparação original`, alt: index === 0 ? 'Comparação real de antes e depois do sorriso, fornecida pela Dra. Andreina' : `Comparação original de resultado ${index + 1}, fornecida pela Dra. Andreina Dawila` }));
const reviewImages: GalleryImage[] = reviews.map((image, index) => ({ src: image.url, title: `Registro original de avaliação ${index + 1}`, alt: `Registro real de avaliação de paciente ${index + 1}` }));

function Brand() {
  return <a href="#inicio" className="brand" aria-label="Dra. Andreina Dawila — início"><span className="monogram" aria-hidden="true">AD</span><span className="min-w-0"><span className="brand-name">Dra. Andreina Dawila</span><span className="brand-sub">Odontologia estética & harmonização facial</span></span></a>;
}
function AppointmentLink({ label = 'Agendar avaliação', treatment, light = false }: { label?: string; treatment?: string; light?: boolean }) {
  return <Button asChild variant={light ? 'ivory' : 'editorial'}><a href={whatsappUrl(treatment)} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight /></a></Button>;
}
function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickContact, setQuickContact] = useState(false);
  const [mobileContact, setMobileContact] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: GalleryImage[]; index: number } | null>(null);
  const reduced = useReducedMotion();
  const openResult = (index: number) => setLightbox({ images: resultImages, index });
  const openReview = (index: number) => setLightbox({ images: reviewImages, index });
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setQuickContact(window.scrollY > 400);
      const heroRect = document.getElementById('inicio')?.getBoundingClientRect();
      const blocked = ['agendamento', 'contato'].some(id => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top < window.innerHeight && rect.bottom > 0;
      });
      setMobileContact(Boolean(heroRect && heroRect.bottom <= 0 && !blocked));
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
  }, [menuOpen]);
  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="shell header-inner"><Brand /><Button asChild variant="ghost" size="icon" className="mobile-header-contact"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contato rápido pelo WhatsApp"><MessageCircle /></a></Button><nav className="desktop-nav" aria-label="Navegação principal">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}<AppointmentLink /></nav><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
      <AnimatePresence>{menuOpen && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Navegação no celular" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.4 }}>{nav.map(([label, id], index) => <motion.a key={id} href={`#${id}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : index * 0.1, ease: editorialEase }} onClick={() => setMenuOpen(false)}>{label}</motion.a>)}<AppointmentLink /></motion.nav>}</AnimatePresence>
    </header>
    <main>
      <section id="inicio" className="hero" aria-label="Dra. Andreina Dawila">
        <HeroPhoto src={hero.url} />
        <div className="shell hero-inner"><div className="hero-content"><span className="eyebrow">Odontologia estética & harmonização facial</span><h1 className="hero-title"><TitleLine delay={0.2}>A beleza está</TitleLine><TitleLine delay={0.3}>nos detalhes.</TitleLine><TitleLine delay={0.4}><em>A harmonia está</em></TitleLine><TitleLine delay={0.5}><em>no equilíbrio.</em></TitleLine></h1><p>Cuidados estéticos personalizados que valorizam a naturalidade, respeitam suas características e destacam a sua beleza.</p><div className="hero-actions"><AppointmentLink /><Button variant="quiet" asChild><a href="#tratamentos">Conhecer tratamentos<ArrowUpRight /></a></Button></div><span className="hero-signature">Dra. Andreina Dawila</span></div></div>
        <div className="shell hero-bottom"><span>Cuidado individual. Beleza natural.</span><a href="#sobre">Conheça a Dra. Andreina<ArrowDown size={14} /></a><span>Sinop · Mato Grosso</span></div>
      </section>
      <div className="intro-line">Sua essência, <em>valorizada em cada detalhe.</em></div>
      <section id="sobre" className="section"><div className="shell about-grid"><Reveal className="about-photo-wrap"><img src={about.url} className="about-photo" alt="Dra. Andreina Dawila em retrato profissional" loading="lazy" decoding="async" /></Reveal><Reveal className="about-copy"><span className="eyebrow">Sobre a Dra. Andreina</span><h2 className="section-title">Beleza, equilíbrio<br />e <em>naturalidade.</em></h2><p className="body-copy">A Dra. Andreina Dawila atua nas áreas de odontologia estética e harmonização facial, com tratamentos voltados à valorização da beleza individual.</p><p className="body-copy">Cada planejamento considera as características e necessidades de cada paciente, buscando resultados harmônicos e personalizados.</p><p className="body-copy">Mais do que realizar procedimentos, a proposta é oferecer uma experiência de cuidado, atenção aos detalhes e valorização da autoestima.</p><div className="about-signature">Dra. Andreina Dawila</div><Button asChild variant="quiet"><a href="#tratamentos">Conheça os tratamentos<ArrowUpRight /></a></Button></Reveal></div></section>
      <section id="tratamentos" className="section treatments"><div className="shell"><Reveal className="section-heading"><div><span className="eyebrow">Tratamentos</span><h2 className="section-title">Tratamentos pensados<br />para <em>valorizar você.</em></h2></div><p className="body-copy">Cada procedimento é planejado individualmente, respeitando as características e os objetivos de cada paciente.</p></Reveal><div className="treatments-grid">{treatments.map((t, i) => <Reveal className={`treatment-row ${i === 2 ? 'treatment-inverted' : ''}`} key={t.name} delay={i * 0.1}><span className="treatment-num">0{i + 1}</span><div><h3>{t.name}</h3><p className="body-copy">{t.description}</p></div>{t.procedures.length > 0 ? <ul className="treatment-list">{t.procedures.map(p => <li key={p}>{p}</li>)}</ul> : <p className="body-copy fullface-note">Os tratamentos são avaliados individualmente e podem ser associados conforme as necessidades e características de cada paciente.</p>}<Button asChild variant="quiet"><a href={whatsappUrl(t.name)} target="_blank" rel="noopener noreferrer">Tenho interesse<ArrowUpRight /></a></Button></Reveal>)}</div></div></section>
      <section id="resultados" className="section"><div className="shell results-layout"><Reveal className="featured-result"><div className="result-image-wrap"><Button variant="image" aria-label="Ampliar resultado antes e depois" onClick={() => openResult(0)}><img src={result.url} className="result-image" alt="Comparação real de antes e depois do sorriso, fornecida pela Dra. Andreina" loading="lazy" decoding="async" /><span className="expand-icon"><Expand size={15} /></span></Button></div><div className="result-caption"><span>ANTES & DEPOIS</span><span>Um cuidado. Uma nova perspectiva.</span></div></Reveal><Reveal className="results-copy"><span className="eyebrow">Resultados reais</span><h2 className="section-title">Resultados que<br />valorizam a<br /><em>naturalidade.</em></h2><p className="body-copy">Cada resultado representa um planejamento individualizado, respeitando as características e a beleza de cada paciente.</p><Button variant="quiet" onClick={() => openResult(0)}>Ver resultado em detalhes<Expand size={14} /></Button><p className="disclaimer">Os resultados podem variar de acordo com as características individuais de cada paciente.</p></Reveal></div><ResultsGallery images={resultImages} onOpen={openResult} /></section>
      <section className="section care"><div className="shell"><Reveal className=""><span className="eyebrow">Nossa essência</span><h2 className="section-title">Uma experiência que<br />começa no <em>cuidado.</em></h2></Reveal><div className="care-grid">{care.map(([title, text], i) => <Reveal className="care-item" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
      <section className="section"><div className="shell"><Reveal className="feedback-heading"><span className="eyebrow">Avaliações & experiências</span><h2 className="section-title">A confiança também se constrói<br />através de <em>experiências.</em></h2><p className="body-copy">Confira alguns registros de feedbacks compartilhados por pacientes.</p></Reveal><Reveal><ReviewCarousel images={reviewImages} onOpen={openReview} /></Reveal></div></section>
      <section id="agendamento" className="appointment"><picture><source media="(min-width:768px)" srcSet={appointment.url} /><img src={fullface.url} alt="Dra. Andreina Dawila no consultório em fotografia profissional" className="appointment-photo" loading="lazy" decoding="async" /></picture><Reveal className="appointment-copy"><span className="eyebrow">Um momento para você</span><h2 className="section-title">Seu próximo passo<br />começa com<br /><em>uma avaliação.</em></h2><p className="body-copy">Conheça as possibilidades de tratamento e descubra quais cuidados fazem sentido para você.</p><AppointmentLink label="Agendar pelo WhatsApp" light /></Reveal></section>
      <section id="contato" className="section"><div className="shell location-grid"><Reveal className="location-copy"><span className="eyebrow">Encontre-nos</span><h2 className="section-title">Estamos esperando<br /><em>por você.</em></h2><div className="contact-line"><MapPin /><div><strong>{clinic.name}</strong><br />{clinic.address}</div></div><div className="contact-line"><Phone /><a href={`tel:+${clinic.phone}`}>{clinic.displayPhone}</a></div><div className="location-actions"><Button asChild variant="editorial"><a href={directionsUrl} target="_blank" rel="noopener noreferrer">Como chegar<ArrowUpRight /></a></Button><Button asChild variant="quiet"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp<ArrowUpRight /></a></Button></div></Reveal><iframe className="location-map" title="Localização da Dra. Andreina Dawila em Sinop" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></section>
    </main>
    <footer className="footer"><div className="shell"><div className="footer-top"><Brand /><p className="footer-address">{clinic.address}<br /><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{clinic.displayPhone}</a></p><nav className="footer-nav" aria-label="Navegação do rodapé">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></div><div className="footer-bottom"><span>© 2026 Dra. Andreina Dawila. Todos os direitos reservados.</span><span>Odontologia Estética & Harmonização Facial</span></div></div></footer>
    <Button asChild className={`floating-contact ${quickContact && !lightbox && !menuOpen ? 'quick-contact-visible' : ''}`} variant="ghost"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp" title="Agendar pelo WhatsApp"><MessageCircle /></a></Button>
    <div className={`mobile-contact-bar ${mobileContact && !lightbox && !menuOpen ? 'quick-contact-visible' : ''}`}><AppointmentLink /></div>
    <Lightbox open={lightbox !== null} close={() => setLightbox(null)} index={lightbox?.index ?? 0} slides={lightbox?.images ?? []} animation={{ fade: reduced ? 0 : 350, swipe: reduced ? 0 : 400 }} controller={{ closeOnBackdropClick: true }} carousel={{ finite: true }} render={{ slideFooter: ({ slide }) => <p className="lightbox-title">{String((slide as { title?: string }).title ?? "")}</p> }} on={{ view: ({ index }) => setLightbox(current => current ? { ...current, index } : null) }} />
  </>;
}
