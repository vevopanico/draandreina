import { useState, type FormEvent } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { clinicPhotos } from "@/lib/clinic-photos";
import { ArchedParallax, Reveal, ScrollLine, TextReveal } from "@/components/editorial-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { clinic, interestWhatsappUrl } from "@/lib/clinic";

const steps = [
  {
    title: "Agendamento",
    text: "Uma primeira conversa para tirar suas dúvidas e consultar os horários disponíveis para avaliação.",
  },
  {
    title: "Avaliação presencial",
    text: "O momento de compartilhar seus objetivos e avaliar suas características e necessidades.",
  },
  {
    title: "Planejamento personalizado",
    text: "As possibilidades são consideradas de forma individual, respeitando sua beleza e seus traços.",
  },
  {
    title: "Procedimento e acompanhamento",
    text: "O cuidado segue o planejamento definido para você, com as orientações indicadas em cada etapa.",
  },
];

export function AppointmentJourney() {
  return (
    <section id="experiencia" className="section journey-section" aria-labelledby="journey-title">
      <div className="shell journey-layout">
        <Reveal>
          <ArchedParallax
            src={clinicPhotos.journey.url}
            alt="Dra. Andreina Dawila sentada no sofá em fotografia profissional"
            className="journey-arch"
            width={1066}
            height={1600}
          />
        </Reveal>

        <div className="journey-copy">
          <Reveal>
            <p className="label">Jornada</p>
            <h2 id="journey-title" className="section-title">
              <TextReveal delay={0.08}>
                Cuidado em cada <em>etapa</em>.
              </TextReveal>
            </h2>
          </Reveal>

          <ol className="journey-timeline">
            <ScrollLine className="journey-line" />
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <Reveal className="journey-step" delay={index * 0.1}>
                  <span className="journey-circle" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function InterestForm({ treatments }: { treatments: string[] }) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [treatment, setTreatment] = useState("");
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !treatment) return;
    const url = interestWhatsappUrl({ name, city, treatment });
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <section
      id="avaliacao"
      className="section section-beige interest-section"
      aria-labelledby="interest-title"
    >
      <div className="shell interest-grid">
        <Reveal>
          <p className="label">Pré-agendamento</p>
          <h2 id="interest-title" className="section-title">
            <TextReveal delay={0.08}>
              O primeiro passo é uma <em>boa conversa</em>.
            </TextReveal>
          </h2>
          <Reveal delay={0.18}>
            <p className="body-copy">
              Uma avaliação individualizada para conhecer suas expectativas e considerar os cuidados
              que fazem sentido para você.
            </p>
          </Reveal>
        </Reveal>

        <Reveal>
          <form className="interest-form" onSubmit={submit}>
            <div className="interest-field">
              <Input
                id="interest-name"
                className="interest-control"
                autoComplete="name"
                placeholder=" "
                required
                maxLength={100}
                pattern=".*\S.*"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <label htmlFor="interest-name" className="floating-label">
                Seu nome
              </label>
            </div>

            <div className="interest-field">
              <label htmlFor="interest-treatment" className="select-field-label">
                Tratamento de interesse
              </label>
              <Select required value={treatment} onValueChange={setTreatment}>
                <SelectTrigger
                  id="interest-treatment"
                  className="interest-control interest-select-trigger"
                >
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent>
                  {[...new Set([...treatments, "Quero entender as possibilidades"])].map(
                    (option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="interest-field">
              <Input
                id="interest-city"
                className="interest-control"
                autoComplete="address-level2"
                placeholder=" "
                maxLength={100}
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />
              <label htmlFor="interest-city" className="floating-label">
                Sua cidade (opcional)
              </label>
            </div>

            <Button type="submit" variant="gold">
              Falar com a equipe
              <ArrowUpRight size={15} />
            </Button>

            <p className="interest-privacy">
              Seus dados serão enviados apenas na conversa com a equipe pelo WhatsApp. O agendamento
              será confirmado no atendimento.
            </p>

            {sentUrl && (
              <p className="interest-status" role="status">
                Sua mensagem está pronta.{" "}
                <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                  Continuar no WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const questions = [
  {
    question: "Como saber qual tratamento é indicado para mim?",
    answer:
      "A indicação depende de uma avaliação profissional individualizada, considerando suas características, necessidades e objetivos. O planejamento é personalizado para cada paciente.",
  },
  {
    question: "Os tratamentos são personalizados?",
    answer:
      "Sim. Cada planejamento considera as características e necessidades de cada paciente, buscando harmonia e naturalidade, com respeito aos traços individuais.",
  },
  {
    question: "Como funciona a avaliação?",
    answer:
      "A avaliação começa com uma escuta cuidadosa dos seus objetivos. A partir das suas características e necessidades, é feito um planejamento pensado especialmente para você.",
  },
  {
    question: "Como faço para agendar?",
    answer: `Entre em contato pelo WhatsApp ${clinic.displayPhone} para conversar com a equipe e consultar os horários disponíveis.`,
  },
  {
    question: "Onde fica o consultório?",
    answer: `${clinic.name} atende em ${clinic.address}`,
  },
];

export function ClinicQuestions() {
  return (
    <section
      id="duvidas"
      className="section section-sand questions-section"
      aria-labelledby="questions-title"
    >
      <div className="shell questions-grid">
        <Reveal>
          <p className="label">Esclarecimentos</p>
          <h2 id="questions-title" className="section-title">
            <TextReveal delay={0.08}>
              Perguntas <em>frequentes</em>.
            </TextReveal>
          </h2>
          <Reveal delay={0.18}>
            <p className="body-copy">Respostas para dúvidas comuns antes da sua avaliação.</p>
          </Reveal>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="clinic-questions">
            {questions.map((item, index) => (
              <AccordionItem value={`question-${index}`} key={item.question}>
                <AccordionTrigger className="clinic-question">
                  <span>{item.question}</span>
                  <span className="clinic-question-plus" aria-hidden="true">
                    <Plus size={18} strokeWidth={1.35} />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="clinic-answer">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
