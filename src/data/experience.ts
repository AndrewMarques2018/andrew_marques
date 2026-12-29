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
    role: "Desenvolvimento de Software e Integrações (PJ)",
    company: "Petskin",
    period: "mai/2026 – atual",
    details: [
      "Reduzi de cerca de 20 minutos para segundos o trabalho manual por venda, com um middleware em NestJS que integra CRM, pagamentos, Bling ERP e logística.",
      "Desenvolvi checkout em React, Next.js e NestJS integrado à Iugu, com Pix, cartão e boleto, reunindo funções antes divididas entre quatro plataformas.",
      "Estruturei os pedidos em etapas com o padrão Saga e rollback, em filas Redis/BullMQ, e criei uma tela de gestão de erros para corrigir e reprocessar falhas.",
      "Reduzi a geração do QR Code Pix de até 14,7 s para cerca de 5 s em testes de carga com k6 e Playwright."
    ]
  },
  {
    id: "plano",
    role: "Desenvolvedor Full Stack",
    company: "Plano Consultoria",
    period: "dez/2022 – mai/2026",
    details: [
      "Desenvolvi e sustentei sistemas em Java, Spring Boot e JavaScript, com JPA/Hibernate e testes JUnit/Mockito.",
      "Desenvolvi automações BPM e integrações governamentais que processaram mais de 200 mil solicitações em um mês.",
      "Liderei tecnicamente o aplicativo Visa Mobi, em React Native e TypeScript, com funcionamento offline para inspeções em campo."
    ]
  },
  {
    id: "freelancer",
    role: "Desenvolvedor Full Stack e Mobile (Freelancer)",
    company: "SouJus e Tabela Plus",
    period: "2024 – fev/2025",
    details: [
      "Desenvolvi individualmente o SouJus, plataforma jurídica em React e Firebase com motor de modelos, assinaturas e pagamentos pelo Mercado Pago.",
      "Desenvolvi o aplicativo Tabela Plus para Android e iOS em React Native, Expo e TypeScript."
    ]
  }
];
