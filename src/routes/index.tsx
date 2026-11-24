import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, ArrowDown, Menu, X, MapPin, Phone, Expand, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { clinic, whatsappUrl, directionsUrl, mapUrl } from '@/lib/clinic';
import hero from '@/assets/andreina-editorial.jpg.asset.json';
import mobile640 from '@/assets/andreina-mobile-640.webp.asset.json';
import mobile960 from '@/assets/andreina-mobile-960.webp.asset.json';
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
type EnlargedImage = { url: string; title: string };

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
  const [enlarged, setEnlarged] = useState<EnlargedImage | null>(null);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 65);
      const heroHeight = document.getElementById('inicio')?.offsetHeight ?? 800;
      setQuickContact(window.scrollY > heroHeight - 80);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);
  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="shell header-inner"><Brand /><Button asChild variant="ghost" size="icon" className="mobile-header-contact"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contato rápido pelo WhatsApp"><MessageCircle /></a></Button><nav className="desktop-nav" aria-label="Navegação principal">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}<AppointmentLink /></nav><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação no celular">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<AppointmentLink /></nav>}
    </header>
    <main>
      <section id="inicio" className="hero" aria-label="Dra. Andreina Dawila">
        <picture><source media="(max-width:800px)" srcSet={`${mobile640.url} 640w, ${mobile960.url} 960w`} sizes="(max-width:600px) 100vw, 800px" /><img src={hero.url} alt="Dra. Andreina Dawila" className="hero-image" fetchPriority="high" /></picture>
        <div className="shell hero-inner"><div className="hero-content"><span className="eyebrow">Odontologia estética & harmonização facial</span><h1 className="hero-title">A beleza está<br className="desktop-break" /> nos detalhes.<br /><em>A harmonia está<br className="desktop-break" /> no equilíbrio.</em></h1><p>Cuidados estéticos personalizados que valorizam a naturalidade, respeitam suas características e destacam a sua beleza.</p><div className="hero-actions"><AppointmentLink /><Button variant="quiet" asChild><a href="#tratamentos">Conhecer tratamentos<ArrowUpRight /></a></Button></div><span className="hero-signature">Dra. Andreina Dawila</span></div></div>
        <div className="shell hero-bottom"><span>Cuidado individual. Beleza natural.</span><a href="#sobre">Conheça a Dra. Andreina<ArrowDown size={14} /></a><span>Sinop · Mato Grosso</span></div>
      </section>
      <div className="intro-line">Sua essência, <em>valorizada em cada detalhe.</em></div>
      <section id="sobre" className="section"><div className="shell about-grid"><div className="about-photo-wrap reveal"><img src={about.url} className="about-photo" alt="Dra. Andreina Dawila em retrato profissional" loading="lazy" /></div><div className="about-copy reveal"><span className="eyebrow">Sobre a Dra. Andreina</span><h2 className="section-title">Beleza, equilíbrio<br />e <em>naturalidade.</em></h2><p className="body-copy">A Dra. Andreina Dawila atua nas áreas de odontologia estética e harmonização facial, com tratamentos voltados à valorização da beleza individual.</p><p className="body-copy">Cada planejamento considera as características e necessidades de cada paciente, buscando resultados harmônicos e personalizados.</p><p className="body-copy">Mais do que realizar procedimentos, a proposta é oferecer uma experiência de cuidado, atenção aos detalhes e valorização da autoestima.</p><div className="about-signature">Dra. Andreina Dawila</div><Button asChild variant="quiet"><a href="#tratamentos">Conheça os tratamentos<ArrowUpRight /></a></Button></div></div></section>
      <section id="tratamentos" className="section treatments"><div className="shell"><div className="section-heading reveal"><div><span className="eyebrow">Tratamentos</span><h2 className="section-title">Tratamentos pensados<br />para <em>valorizar você.</em></h2></div><p className="body-copy">Cada procedimento é planejado individualmente, respeitando as características e os objetivos de cada paciente.</p></div><div>{treatments.map((t, i) => <article className="treatment-row reveal" key={t.name}><span className="treatment-num">0{i + 1}</span><div><h3>{t.name}</h3><p className="body-copy">{t.description}</p></div>{t.procedures.length > 0 ? <ul className="treatment-list">{t.procedures.map(p => <li key={p}>{p}</li>)}</ul> : <p className="body-copy fullface-note">Os tratamentos são avaliados individualmente e podem ser associados conforme as necessidades e características de cada paciente.</p>}<Button asChild variant="quiet"><a href={whatsappUrl(t.name)} target="_blank" rel="noopener noreferrer">Tenho interesse<ArrowUpRight /></a></Button></article>)}</div></div></section>
      <section id="resultados" className="section"><div className="shell results-layout"><div className="reveal"><div className="result-image-wrap"><Button variant="image" aria-label="Ampliar resultado antes e depois" onClick={() => setEnlarged({ url: result.url, title: 'Resultado — antes e depois' })}><img src={result.url} className="result-image" alt="Comparação real de antes e depois do sorriso, fornecida pela Dra. Andreina" loading="lazy" /><span className="expand-icon"><Expand size={15} /></span></Button></div><div className="result-caption"><span>ANTES & DEPOIS</span><span>Um cuidado. Uma nova perspectiva.</span></div></div><div className="results-copy reveal"><span className="eyebrow">Resultados reais</span><h2 className="section-title">Resultados que<br />valorizam a<br /><em>naturalidade.</em></h2><p className="body-copy">Cada resultado representa um planejamento individualizado, respeitando as características e a beleza de cada paciente.</p><Button variant="quiet" onClick={() => setEnlarged({ url: result.url, title: 'Resultado — antes e depois' })}>Ver resultado em detalhes<Expand size={14} /></Button><p className="disclaimer">Os resultados podem variar de acordo com as características individuais de cada paciente.</p></div></div><div className="shell results-gallery" aria-label="Galeria de resultados reais">{additionalResults.map((image, i) => <figure className="gallery-result reveal" key={image.asset_id}><div className="result-image-wrap"><Button variant="image" aria-label={`Ampliar resultado ${i + 2} antes e depois`} onClick={() => setEnlarged({ url: image.url, title: `Resultado ${String(i + 2).padStart(2, '0')} — comparação original` })}><img src={image.url} className="result-image" alt={`Comparação original de resultado ${i + 2}, fornecida pela Dra. Andreina Dawila`} loading="lazy" /><span className="expand-icon"><Expand size={15} /></span></Button></div><figcaption className="result-caption"><span>RESULTADO {String(i + 2).padStart(2, '0')}</span><span>ANTES & DEPOIS</span></figcaption></figure>)}</div></section>
      <section className="section care"><div className="shell"><div className="reveal"><span className="eyebrow">Nossa essência</span><h2 className="section-title">Uma experiência que<br />começa no <em>cuidado.</em></h2></div><div className="care-grid">{care.map(([title, text], i) => <div className="care-item reveal" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
      <section className="section"><div className="shell"><div className="feedback-heading reveal"><span className="eyebrow">Avaliações & experiências</span><h2 className="section-title">A confiança também se constrói<br />através de <em>experiências.</em></h2><p className="body-copy">Confira alguns registros de feedbacks compartilhados por pacientes.</p></div><div className="feedback-grid reveal">{reviews.map((review, i) => <div className="review-frame" key={review.asset_id}><Button variant="image" aria-label={`Ampliar avaliação ${i+1}`} onClick={() => setEnlarged({ url: review.url, title: `Registro original de avaliação ${i+1}` })}><img className="review-image" src={review.url} alt={`Registro real de avaliação de paciente ${i+1}`} loading="lazy" /><span className="expand-icon"><Expand size={13} /></span></Button></div>)}</div></div></section>
      <section id="agendamento" className="appointment"><picture><source media="(min-width:801px)" srcSet={appointment.url} /><img src={fullface.url} alt="Dra. Andreina Dawila no consultório em fotografia profissional" className="appointment-photo" loading="lazy" /></picture><div className="appointment-copy reveal"><span className="eyebrow">Um momento para você</span><h2 className="section-title">Seu próximo passo<br />começa com<br /><em>uma avaliação.</em></h2><p className="body-copy">Conheça as possibilidades de tratamento e descubra quais cuidados fazem sentido para você.</p><AppointmentLink label="Agendar pelo WhatsApp" /></div></section>
      <section id="contato" className="section"><div className="shell location-grid"><div className="location-copy reveal"><span className="eyebrow">Encontre-nos</span><h2 className="section-title">Estamos esperando<br /><em>por você.</em></h2><div className="contact-line"><MapPin /><div><strong>{clinic.name}</strong><br />{clinic.address}</div></div><div className="contact-line"><Phone /><a href={`tel:+${clinic.phone}`}>{clinic.displayPhone}</a></div><div className="location-actions"><Button asChild variant="editorial"><a href={directionsUrl} target="_blank" rel="noopener noreferrer">Como chegar<ArrowUpRight /></a></Button><Button asChild variant="quiet"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp<ArrowUpRight /></a></Button></div></div><iframe className="location-map" title="Localização da Dra. Andreina Dawila em Sinop" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></section>
    </main>
    <footer className="footer"><div className="shell"><div className="footer-top"><Brand /><p className="footer-address">{clinic.address}<br /><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{clinic.displayPhone}</a></p><nav className="footer-nav" aria-label="Navegação do rodapé">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></div><div className="footer-bottom"><span>© 2026 Dra. Andreina Dawila. Todos os direitos reservados.</span><span>Odontologia Estética & Harmonização Facial</span></div></div></footer>
    <Button asChild className={`floating-contact ${quickContact && !enlarged && !menuOpen ? 'quick-contact-visible' : ''}`} variant="ghost"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp" title="Agendar pelo WhatsApp"><MessageCircle /></a></Button>
    <Dialog.Root open={enlarged !== null} onOpenChange={open => { if (!open) setEnlarged(null); }}><Dialog.Portal><Dialog.Overlay className="lightbox-overlay" /><Dialog.Content className="lightbox-content" aria-describedby={undefined}><Dialog.Title className="lightbox-title">{enlarged?.title}</Dialog.Title>{enlarged && <img src={enlarged.url} alt={enlarged.title} className="lightbox-image" />}<Dialog.Close asChild><Button variant="ghost" size="icon" className="lightbox-close" aria-label="Fechar imagem"><X /></Button></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>
  </>;
}
