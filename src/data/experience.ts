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
    role: "Engenheiro de Software Especialista",
    company: "Petskin",
    period: "06/2026 – Presente",
    details: [
      "Arquitetou um Middleware Event-Driven em NestJS e TypeScript, automatizando 100% da conciliação logística e de vendas entre múltiplos gateways (Mercado Livre, Amazon, IUGU) e o ERP Bling.",
      "Implementação de processamento assíncrono com mensageria via Redis e BullMQ, configurando políticas de backoff exponencial e Dead Letter Queues (DLQ).",
      "Assegurou integridade em cenários de alta concorrência estruturando um motor de dupla validação de idempotência (Banco de Dados + ERP)."
    ]
  },
  {
    id: "consultoria",
    role: "Arquiteto de Software & Tech Lead",
    company: "Consultoria B2B / Freelance",
    period: "01/2024 – Presente",
    details: [
      "SincroOne (IPaaS Multi-Tenant): Desenho arquitetural de middleware de missão crítica com Padrão Saga e Distributed Lock no Redis.",
      "Dynamic Report Engine: Desenvolvimento de pipeline ETL em memória (TypeScript) baseado em Schema-driven design.",
      "SouJus (Plataforma SaaS): Engenharia de backend serverless e automação de pagamentos (Mercado Pago), orquestrando webhooks."
    ]
  },
  {
    id: "plano",
    role: "Desenvolvedor Full Stack",
    company: "Plano Consultoria",
    period: "12/2022 – 05/2026",
    details: [
      "Liderou a atualização de ambientes legados Lecom da versão 5.30 para 5.60, assegurando a integridade de dados e estabilidade.",
      "Inseriu o ecossistema TypeScript e React Native na empresa, sendo o responsável técnico pelo app Visa Mobi (offline-first).",
      "Construiu fluxos de automação (BPM) integrados a robôs em Java e à plataforma Gov.br, otimizando processamento de Big Data."
    ]
  }
];