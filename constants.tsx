
// Fix: Complete the truncated file and export constants required by App.tsx
import { ServiceItem, FAQItem, Testimonial } from './types';

export const BRAND_NAME = "MS Cuidando com Amor";
export const PRIMARY_COLOR = "#DC2626"; // Tailwind red-600 color equivalent

export const SERVICES: ServiceItem[] = [
  {
    title: "Pós-Operatório",
    description: "Assistência especializada para uma recuperação segura e confortável no ambiente domiciliar.",
    icon: "🏥"
  },
  {
    title: "Cuidado de Idosos",
    description: "Monitoramento completo e companhia para garantir a qualidade de vida na melhor idade.",
    icon: "👴"
  },
  {
    title: "Doenças Crônicas",
    description: "Suporte contínuo para portadores de Alzheimer, Parkinson e outras condições complexas.",
    icon: "🩺"
  },
  {
    title: "Acompanhamento 24h",
    description: "Equipe disponível em turnos para assistência ininterrupta e segurança total.",
    icon: "🛡️"
  },
  {
    title: "Gestão de Saúde",
    description: "Administração rigorosa de horários e dosagens conforme prescrição médica.",
    icon: "📊"
  },
  {
    title: "Auxílio Mobilidade",
    description: "Ajuda especializada para higiene, locomoção e atividades do cotidiano.",
    icon: "🚶"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ricardo Mendes",
    location: "São Paulo, SP",
    text: "A MS Cuidando com Amor trouxe tranquilidade para nossa família. O cuidador é extremamente profissional e carinhoso com meu pai."
  },
  {
    name: "Ana Beatriz",
    location: "Santo André, SP",
    text: "O atendimento pós-operatório da minha mãe foi impecável. Recomendo a todos que buscam excelência e humanização."
  },
  {
    name: "Sérgio Almeida",
    location: "Alphaville, SP",
    text: "Protocolos claros e relatórios diários que nos deixam seguros mesmo quando estamos longe. Serviço de primeira linha."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como é feita a seleção dos cuidadores?",
    answer: "Nossos cuidadores passam por um rigoroso processo de seleção que inclui checagem de antecedentes, testes psicométricos e avaliação de competências técnicas."
  },
  {
    question: "Vocês atendem em quais regiões?",
    answer: "Atendemos toda a cidade de São Paulo, Grande ABC e a região de Alphaville/Barueri."
  },
  {
    question: "O atendimento é 24 horas?",
    answer: "Sim, oferecemos planos que vão desde acompanhamento por períodos específicos até plantões de 24 horas."
  }
];
