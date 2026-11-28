import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CalendarDays, ClipboardList, MessagesSquare, ScanFace } from 'lucide-react';
import { Reveal } from '@/components/editorial-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { clinic, interestWhatsappUrl } from '@/lib/clinic';

const steps = [
  { title: 'Agendamento', text: 'Uma primeira conversa para tirar suas dúvidas e consultar os horários disponíveis para avaliação.', icon: CalendarDays },
  { title: 'Avaliação individual', text: 'O momento de compartilhar seus objetivos e avaliar suas características e necessidades.', icon: ScanFace },
  { title: 'Planejamento', text: 'As possibilidades são consideradas de forma personalizada, respeitando sua beleza individual.', icon: ClipboardList },
  { title: 'Próximos passos', text: 'Converse sobre os cuidados e as orientações indicadas para o seu planejamento.', icon: MessagesSquare },
];

export function AppointmentJourney() {
  return <section id="experiencia" className="section journey-section" aria-labelledby="journey-title"><div className="shell">
    <Reveal className="section-heading"><h2 id="journey-title" className="section-title">Cuidado em cada etapa.</h2><p className="body-copy">Da primeira conversa ao planejamento, um olhar atento às suas características e aos seus objetivos.</p></Reveal>
    <ol className="journey-grid">{steps.map(({ title, text, icon: Icon }, index) => <li key={title}><Reveal delay={index * 0.08}><Icon className="journey-icon" size={24} strokeWidth={1.25} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></Reveal></li>)}</ol>
  </div></section>;
}

export function InterestForm({ treatments }: { treatments: string[] }) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [treatment, setTreatment] = useState('');
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !treatment) return;
    const url = interestWhatsappUrl({ name, city, treatment });
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  }
  return <section id="avaliacao" className="section interest-section" aria-labelledby="interest-title"><div className="shell interest-grid">
    <Reveal><h2 id="interest-title" className="section-title">O primeiro passo é uma boa conversa.</h2><p className="body-copy">Uma avaliação individualizada para conhecer suas expectativas e considerar os cuidados que fazem sentido para você.</p></Reveal>
    <Reveal><form className="interest-form" onSubmit={submit}>
      <div className="interest-field"><label htmlFor="interest-name">Seu nome</label><Input id="interest-name" className="interest-control" autoComplete="name" required maxLength={100} pattern=".*\S.*" value={name} onChange={event => setName(event.target.value)} /></div>
      <div className="interest-field"><label htmlFor="interest-treatment">Tratamento de interesse</label><Select required value={treatment} onValueChange={setTreatment}><SelectTrigger id="interest-treatment" className="interest-control"><SelectValue placeholder="Selecione uma opção" /></SelectTrigger><SelectContent>{[...new Set([...treatments, 'Quero entender as possibilidades'])].map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent></Select></div>
      <div className="interest-field"><label htmlFor="interest-city">Sua cidade <span>(opcional)</span></label><Input id="interest-city" className="interest-control" autoComplete="address-level2" maxLength={100} value={city} onChange={event => setCity(event.target.value)} /></div>
      <Button type="submit" variant="editorial">Falar com a equipe<ArrowUpRight /></Button>
      <p className="interest-privacy">Seus dados serão enviados apenas na conversa com a equipe pelo WhatsApp. O agendamento será confirmado no atendimento.</p>
      {sentUrl && <p className="interest-status" role="status">Sua mensagem está pronta. <a href={sentUrl} target="_blank" rel="noopener noreferrer">Continuar no WhatsApp<ArrowUpRight size={14} /></a></p>}
    </form></Reveal>
  </div></section>;
}

const questions = [
  { question: 'Como saber qual procedimento é indicado para mim?', answer: 'A indicação depende de uma avaliação profissional individualizada, considerando suas características, necessidades e objetivos. O planejamento é personalizado para cada paciente.' },
  { question: 'Os tratamentos são personalizados?', answer: 'Sim. Cada planejamento considera as características e necessidades de cada paciente, buscando harmonia e naturalidade, com respeito aos traços individuais.' },
  { question: 'Como faço para agendar uma avaliação?', answer: `Entre em contato pelo WhatsApp ${clinic.displayPhone} para conversar com a equipe e consultar os horários disponíveis.` },
  { question: 'Os resultados são iguais para todos?', answer: 'Não. Os resultados podem variar de acordo com as características individuais de cada paciente. As comparações apresentadas são resultados reais e não representam uma garantia de resultado.' },
  { question: 'Onde fica o consultório?', answer: `${clinic.name} atende em ${clinic.address}` },
];

export function ClinicQuestions() {
  return <section id="duvidas" className="section questions-section" aria-labelledby="questions-title"><div className="shell questions-grid">
    <Reveal><h2 id="questions-title" className="section-title">Informação também é cuidado.</h2><p className="body-copy">Dúvidas frequentes antes da sua avaliação.</p></Reveal>
    <Reveal><Accordion type="single" collapsible className="clinic-questions">{questions.map((item, index) => <AccordionItem value={`question-${index}`} key={item.question}><AccordionTrigger className="clinic-question">{item.question}</AccordionTrigger><AccordionContent className="clinic-answer">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal>
  </div></section>;
}