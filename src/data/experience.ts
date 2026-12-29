export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  details: string[];
}

export const experienceData: Experience[] = [
  {
    id: "petskin",
    role: "Engenheiro de Software Full Stack",
    company: "Petskin",
    period: "05/2026 – Presente",
    details: [
      "Desenvolvi checkout em React, Next.js e NestJS integrado à Iugu, com Pix, cartão e boleto.",
      "Projetei middleware em NestJS e TypeScript que integra as vendas automaticamente ao Bling ERP e ao CRM, além de e-commerce e logística.",
      "Implementei filas com Redis e BullMQ, com retentativas e idempotência para evitar pedidos e pagamentos duplicados."
    ]
  },
  {
    id: "plano",
    role: "Desenvolvedor Full Stack",
    company: "Plano Consultoria",
    period: "12/2022 – 05/2026",
    details: [
      "Desenvolvi e sustentei sistemas em Java, Spring Boot e JavaScript, com JPA/Hibernate e testes JUnit/Mockito.",
      "Desenvolvi automações BPM e integrações governamentais que processaram mais de 200 mil solicitações em um mês.",
      "Liderei tecnicamente o aplicativo Visa Mobi (React Native/TypeScript), com estratégia offline-first para inspeções em campo."
    ]
  }
];
