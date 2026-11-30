import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  X,
} from "lucide-react";
import {
  ArchedParallax,
  HeroPhoto,
  Reveal,
  TitleLine,
  editorialEase,
} from "@/components/editorial-motion";
import { ResultsGallery, type GalleryImage } from "@/components/clinic-gallery";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import {
  AppointmentJourney,
  ClinicQuestions,
  InterestForm,
} from "@/components/appointment-journey";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/testimonials";
import { clinic, directionsUrl, instagramUrl, mapUrl, whatsappUrl } from "@/lib/clinic";
import hero from "@/assets/andreina-editorial.jpg.asset.json";
import heroMobile from "@/assets/andreina-mobile-960.webp.asset.json";
import about from "@/assets/about.jpg.asset.json";
import portrait from "@/assets/portrait.jpg.asset.json";
import result from "@/assets/result.jpg.asset.json";
import result2 from "@/assets/result2.jpg.asset.json";
import result3 from "@/assets/result3.jpg.asset.json";
import result4 from "@/assets/result4.jpg.asset.json";
import result5 from "@/assets/result5.jpg.asset.json";
import result6 from "@/assets/result6.jpg.asset.json";
import result7 from "@/assets/result7.jpg.asset.json";
import result8 from "@/assets/result8.jpg.asset.json";
import result9 from "@/assets/result9.jpg.asset.json";
import result10 from "@/assets/result10.jpg.asset.json";
import result11 from "@/assets/result11.jpg.asset.json";
import fullface from "@/assets/fullface.jpg.asset.json";

const pageDescription =
  "Odontologia estética, harmonização facial e planejamento estético personalizado com a Dra. Andreina Dawila em Sinop, MT. Agende sua avaliação.";

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: clinic.name,
  description: pageDescription,
  telephone: "+5566999221437",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. das Caviúnas, 1884 - St. Comercial",
    addressLocality: "Sinop",
    addressRegion: "MT",
    postalCode: "78550-099",
    addressCountry: "BR",
  },
  sameAs: [instagramUrl],
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Andreina Dawila | Odontologia Estética & Harmonização Facial" },
      { name: "description", content: pageDescription },
      { property: "og:title", content: "Dra. Andreina Dawila | Beleza, equilíbrio e naturalidade" },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: hero.url, media: "(min-width: 1024px)" },
      { rel: "preload", as: "image", href: heroMobile.url, media: "(max-width: 1023px)" },
    ],
    scripts: [{ type: "application/ld+json", children: structuredData }],
  }),
  component: Index,
});

const nav = [
  ["Sobre", "sobre"],
  ["Tratamentos", "tratamentos"],
  ["Resultados", "resultados"],
  ["Contato", "contato"],
] as const;

const treatments = [
  {
    name: "Estética Dental",
    description:
      "Cuidados voltados à estética do sorriso, buscando harmonia, proporção e naturalidade.",
    procedures: [
      "Facetas de resina",
      "Lentes em porcelana",
      "Clareamento dental",
      "Planejamento estético do sorriso",
    ],
  },
  {
    name: "Harmonização Facial",
    description:
      "Procedimentos estéticos que buscam equilíbrio e valorização dos traços individuais.",
    procedures: [
      "Preenchimento labial",
      "Preenchimento de olheiras e sulcos",
      "Rinomodelação",
      "Bioestimuladores",
      "Toxina botulínica",
      "Protocolos personalizados",
    ],
  },
  {
    name: "Planejamento Full Face",
    description: "Uma abordagem integrada que considera a harmonia facial como um todo.",
    procedures: [],
  },
];

const care = [
  ["Olhar individualizado", "Cada paciente possui características e necessidades próprias."],
  [
    "Planejamento personalizado",
    "Os procedimentos são considerados de acordo com os objetivos de cada pessoa.",
  ],
  [
    "Valorização da naturalidade",
    "A proposta é buscar equilíbrio e harmonia, respeitando os traços individuais.",
  ],
  ["Atenção aos detalhes", "Uma experiência pautada pelo cuidado, atenção e planejamento."],
] as const;

const additionalResults = [
  result2,
  result3,
  result4,
  result5,
  result6,
  result7,
  result8,
  result9,
  result10,
  result11,
];

const resultImages: GalleryImage[] = [result, ...additionalResults].map((image, index) => ({
  src: image.url,
  title:
    index === 0
      ? "Resultado — antes e depois"
      : `Resultado ${String(index + 1).padStart(2, "0")} — comparação original`,
  alt:
    index === 0
      ? "Comparação real de antes e depois do sorriso, fornecida pela Dra. Andreina"
      : `Comparação original de resultado ${index + 1}, fornecida pela Dra. Andreina Dawila`,
}));

const reviewImages: GalleryImage[] = testimonials.map((review) => ({
  src: review.source,
  title: `Avaliação original de ${review.name}`,
  alt: `Avaliação de ${review.name} no Google`,
}));

function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Dra. Andreina Dawila — início">
      <span className="brand-name">Dra. Andreina Dawila</span>
      <span className="brand-tagline">Odontologia &amp; Harmonização</span>
    </a>
  );
}

function AppointmentLink({
  label = "Agendar avaliação",
  treatment,
  variant = "gold",
}: {
  label?: string;
  treatment?: string;
  variant?: "gold" | "goldOutline" | "ivory";
}) {
  return (
    <Button asChild variant={variant}>
      <a href={whatsappUrl(treatment)} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight size={15} />
      </a>
    </Button>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [quickContact, setQuickContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: GalleryImage[]; index: number } | null>(null);
  const reduced = useReducedMotion();

  const openResult = (index: number) => setLightbox({ images: resultImages, index });
  const openReview = (index: number) => setLightbox({ images: reviewImages, index });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 120) setHasScrolled(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!hasScrolled) return;
    const timer = window.setTimeout(() => setQuickContact(true), 2000);
    return () => window.clearTimeout(timer);
  }, [hasScrolled]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}
      >
        <div className="shell header-inner">
          <Brand />

          <nav className="header-nav" aria-label="Navegação principal">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-cta"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar avaliação
              <ArrowUpRight size={14} />
            </a>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: editorialEase }}
          >
            <nav className="mobile-menu-nav" aria-label="Navegação móvel">
              {nav.map(([label, id], index) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                  <span>
                    <span className="num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{label}</span>
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.35} />
                </a>
              ))}
            </nav>

            <div className="mobile-menu-footer">
              <AppointmentLink label="Agendar avaliação" variant="gold" />
              <p className="mobile-menu-meta">{clinic.address}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section id="inicio" className="hero" aria-label="Dra. Andreina Dawila">
          <HeroPhoto src={hero.url} mobileSrc={heroMobile.url} />
          <div className="hero-scrim-ltr" aria-hidden="true" />
          <div className="hero-scrim-top" aria-hidden="true" />
          <div className="hero-scrim-bottom" aria-hidden="true" />

          <div className="shell hero-overlay">
            <div className="hero-content">
              <motion.div
                className="hero-hairline"
                aria-hidden="true"
                initial={reduced ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                style={{ transformOrigin: "left" }}
                transition={{ duration: reduced ? 0 : 0.75, delay: 0.15, ease: editorialEase }}
              />
              <motion.p
                className="hero-eyebrow"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.75, delay: 0.25, ease: editorialEase }}
              >
                Odontologia estética &amp; harmonização facial
              </motion.p>

              <h1 className="hero-title">
                <TitleLine delay={0.37}>
                  A beleza está nos <em>detalhes</em>.
                </TitleLine>
                <TitleLine delay={0.49}>
                  A harmonia está no <em>equilíbrio</em>.
                </TitleLine>
              </h1>

              <motion.p
                className="hero-lead"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.8, delay: 0.61, ease: editorialEase }}
              >
                Cuidados estéticos personalizados que valorizam a naturalidade, respeitam suas
                características e destacam a sua beleza.
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.8, delay: 0.73, ease: editorialEase }}
              >
                <AppointmentLink label="Agendar avaliação" variant="gold" />
                <a href="#tratamentos" className="hero-secondary-link">
                  Conhecer tratamentos
                  <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </div>

          <a href="#sobre" className="hero-scroll" aria-label="Rolar para a seção sobre">
            <span>scroll</span>
            <span className="hero-scroll-line" aria-hidden="true" />
          </a>
        </section>

        <section id="sobre" className="section" aria-labelledby="about-title">
          <div className="shell about-grid">
            <Reveal>
              <ArchedParallax
                src={about.url}
                alt="Dra. Andreina Dawila em retrato profissional"
                className="about-arch"
                width={900}
                height={1125}
              />
            </Reveal>

            <Reveal className="about-copy">
              <p className="label">Essência</p>
              <h2 id="about-title" className="section-title">
                Beleza, <em>equilíbrio</em> e naturalidade.
              </h2>
              <p className="body-copy about-dropcap">
                A Dra. Andreina Dawila atua nas áreas de odontologia estética e harmonização facial,
                com tratamentos voltados à valorização da beleza individual.
              </p>
              <p className="body-copy">
                Cada planejamento considera as características e necessidades de cada paciente,
                buscando resultados harmônicos e personalizados.
              </p>
              <p className="body-copy">
                Mais do que realizar procedimentos, a proposta é oferecer uma experiência de
                cuidado, atenção aos detalhes e valorização da autoestima.
              </p>
              <blockquote className="about-quote">
                &ldquo;Mais do que realizar procedimentos, a proposta é oferecer uma experiência de
                cuidado.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </section>

        <section
          id="tratamentos"
          className="section section-sand"
          aria-labelledby="treatments-title"
        >
          <div className="shell">
            <Reveal className="section-heading">
              <div>
                <p className="label">Procedimentos</p>
                <h2 id="treatments-title" className="section-title">
                  Tratamentos pensados para <em>valorizar você</em>.
                </h2>
              </div>
              <p className="body-copy">
                Cada procedimento é planejado individualmente, respeitando as características e os
                objetivos de cada paciente.
              </p>
            </Reveal>

            <div className="treatments-desktop">
              {treatments.map((t, i) => (
                <Reveal className="treatment-row" key={t.name} delay={i * 0.08}>
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{t.name}</h3>
                    <p className="body-copy">{t.description}</p>
                    <Button asChild variant="quiet">
                      <a href={whatsappUrl(t.name)} target="_blank" rel="noopener noreferrer">
                        Tenho interesse
                        <ArrowRight size={14} strokeWidth={1.5} />
                      </a>
                    </Button>
                  </div>
                  {t.procedures.length > 0 ? (
                    <ul className="treatment-list">
                      {t.procedures.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="body-copy fullface-note">
                      Os tratamentos são avaliados individualmente e podem ser associados conforme
                      as necessidades e características de cada paciente.
                    </p>
                  )}
                </Reveal>
              ))}
            </div>

            <div className="treatments-mobile">
              <Accordion type="single" collapsible>
                {treatments.map((t, i) => (
                  <AccordionItem key={t.name} value={`treatment-${i}`}>
                    <AccordionTrigger className="treatment-mobile-trigger">
                      <span className="treatment-mobile-heading">
                        <span className="num" aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{t.name}</span>
                      </span>
                      <span className="clinic-question-plus" aria-hidden="true">
                        <Plus size={18} strokeWidth={1.35} />
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="treatment-mobile-body">
                      <p className="body-copy">{t.description}</p>
                      {t.procedures.length > 0 ? (
                        <ul className="treatment-list">
                          {t.procedures.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="body-copy fullface-note">
                          Os tratamentos são avaliados individualmente e podem ser associados
                          conforme as necessidades e características de cada paciente.
                        </p>
                      )}
                      <div>
                        <Button asChild variant="quiet">
                          <a href={whatsappUrl(t.name)} target="_blank" rel="noopener noreferrer">
                            Tenho interesse
                            <ArrowRight size={14} strokeWidth={1.5} />
                          </a>
                        </Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <p className="treatments-note">
              Todos os protocolos são definidos após avaliação presencial individualizada.
            </p>
          </div>
        </section>

        <section id="resultados" className="section" aria-labelledby="results-title">
          <div className="shell">
            <Reveal className="section-heading">
              <div>
                <p className="label">Galeria real</p>
                <h2 id="results-title" className="section-title">
                  Resultados que valorizam a <em>naturalidade</em>.
                </h2>
              </div>
              <div className="results-aside">
                <p className="body-copy">
                  Cada resultado representa um planejamento individualizado, respeitando as
                  características e a beleza de cada paciente.
                </p>
                <p className="disclaimer">
                  Os resultados podem variar de acordo com as características individuais de cada
                  paciente.
                </p>
              </div>
            </Reveal>
          </div>
          <ResultsGallery images={resultImages} onOpen={openResult} />
        </section>

        <section className="section section-sand" aria-labelledby="care-title">
          <div className="shell">
            <Reveal className="section-heading">
              <div>
                <p className="label">Diferenciais</p>
                <h2 id="care-title" className="section-title">
                  Uma experiência que começa no <em>cuidado</em>.
                </h2>
              </div>
              <p className="body-copy">
                Escuta atenta, planejamento individualizado e respeito aos seus traços em cada etapa
                do atendimento.
              </p>
            </Reveal>

            <div className="pillars-grid">
              {care.map(([title, text], index) => (
                <Reveal className="pillar" key={title} delay={index * 0.08}>
                  <span className="num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <AppointmentJourney />

        <section
          id="depoimentos"
          className="section section-sand testimonials-section"
          aria-labelledby="depoimentos-title"
        >
          <div className="shell">
            <Reveal>
              <p className="label" style={{ justifyContent: "center" }}>
                Depoimentos
              </p>
              <h2
                id="depoimentos-title"
                className="section-title"
                style={{ marginInline: "auto", textAlign: "center", marginBottom: "48px" }}
              >
                Palavras de quem confia no <em>cuidado</em>.
              </h2>
            </Reveal>
            <Reveal>
              <TestimonialsCarousel onOpen={openReview} />
            </Reveal>
          </div>
        </section>

        <section id="agendamento" className="appointment" aria-labelledby="appointment-title">
          <picture>
            <img
              src={fullface.url}
              alt="Dra. Andreina Dawila no consultório em fotografia profissional"
              width={1600}
              height={1067}
              className="appointment-photo"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="appointment-scrim-ltr" aria-hidden="true" />
          <div className="appointment-scrim-top" aria-hidden="true" />

          <div className="shell appointment-shell">
            <Reveal className="appointment-copy">
              <p className="label">Atendimento personalizado</p>
              <h2 id="appointment-title" className="section-title">
                Seu próximo passo começa com uma <em>avaliação</em>.
              </h2>
              <p className="body-copy">
                Conheça as possibilidades de tratamento e descubra quais cuidados fazem sentido para
                você.
              </p>
              <AppointmentLink label="Agendar pelo WhatsApp" variant="gold" />
            </Reveal>
          </div>
        </section>

        <InterestForm
          treatments={treatments.flatMap((treatment) => [treatment.name, ...treatment.procedures])}
        />

        <section id="contato" className="section location-section" aria-labelledby="location-title">
          <div className="shell">
            <div className="location-box">
              <Reveal className="location-copy">
                <p className="label">Localização</p>
                <h2 id="location-title" className="section-title">
                  Estamos esperando <em>por você</em>.
                </h2>
                <div className="contact-line">
                  <MapPin aria-hidden="true" />
                  <div>
                    <strong>{clinic.name}</strong>
                    <br />
                    {clinic.address}
                  </div>
                </div>
                <div className="contact-line">
                  <Phone aria-hidden="true" />
                  <a href={`tel:+${clinic.phone}`}>{clinic.displayPhone}</a>
                </div>
                <div className="location-actions">
                  <Button asChild variant="gold">
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                      Como chegar
                      <ArrowUpRight size={15} />
                    </a>
                  </Button>
                  <Button asChild variant="quiet">
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                      <ArrowUpRight size={14} />
                    </a>
                  </Button>
                </div>
              </Reveal>

              <iframe
                className="location-map"
                title="Localização da Dra. Andreina Dawila em Sinop"
                src={mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <ClinicQuestions />

        <section id="instagram" className="section" aria-labelledby="instagram-title">
          <div className="shell instagram-strip">
            <Reveal className="instagram-copy">
              <p className="label">@{clinic.instagram}</p>
              <h2 id="instagram-title" className="section-title">
                Cuidado, rotina e <em>beleza natural</em>.
              </h2>
              <p className="body-copy">
                Acompanhe a Dra. Andreina Dawila no Instagram: cuidados estéticos, naturalidade e um
                olhar atento à beleza individual.
              </p>
              <Button asChild variant="goldOutline">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Instagram size={15} strokeWidth={1.5} aria-hidden="true" />
                  Seguir @{clinic.instagram}
                  <ArrowUpRight size={15} />
                </a>
              </Button>
            </Reveal>

            <Reveal className="instagram-mosaic" delay={0.1}>
              <div className="instagram-tile">
                <img
                  src={about.url}
                  alt="Dra. Andreina Dawila em retrato no consultório"
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="instagram-tile">
                <img
                  src={portrait.url}
                  alt="Dra. Andreina Dawila sorrindo no consultório"
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="instagram-tile">
                <img
                  src={fullface.url}
                  alt="Atendimento estético com a Dra. Andreina Dawila"
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-top">
            <div>
              <Brand />
              <p className="footer-about">
                Odontologia estética e harmonização facial com planejamento individualizado e
                valorização da naturalidade em Sinop, MT.
              </p>
            </div>
            <div className="footer-col">
              <h3>Navegação</h3>
              <nav aria-label="Navegação do rodapé">
                {nav.map(([label, id]) => (
                  <a key={id} href={`#${id}`}>
                    {label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="footer-col">
              <h3>Atendimento</h3>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                {clinic.displayPhone}
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                @{clinic.instagram}
              </a>
            </div>
            <div className="footer-col">
              <h3>Consultório</h3>
              <p>{clinic.address}</p>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                Ver no mapa
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Dra. Andreina Dawila. Todos os direitos reservados.</span>
            <span>Odontologia Estética &amp; Harmonização Facial</span>
          </div>
        </div>
      </footer>

      <Button
        asChild
        className={`floating-contact ${quickContact && !lightbox && !menuOpen ? "quick-contact-visible" : ""}`}
        variant="ghost"
      >
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp"
          title="Agendar pelo WhatsApp"
        >
          <MessageCircle strokeWidth={1.6} />
        </a>
      </Button>

      <Lightbox
        open={lightbox !== null}
        close={() => setLightbox(null)}
        index={lightbox?.index ?? 0}
        slides={lightbox?.images ?? []}
        animation={{ fade: reduced ? 0 : 350, swipe: reduced ? 0 : 400 }}
        controller={{ closeOnBackdropClick: true }}
        carousel={{ finite: true }}
        render={{
          slideFooter: ({ slide }) => (
            <p className="lightbox-title">{String((slide as { title?: string }).title ?? "")}</p>
          ),
        }}
        on={{
          view: ({ index }) => setLightbox((current) => (current ? { ...current, index } : null)),
        }}
      />
    </>
  );
}
