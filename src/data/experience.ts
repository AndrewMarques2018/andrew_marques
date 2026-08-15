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
      "Arquitetei um middleware event-driven em NestJS e TypeScript que elimina a conciliação manual entre múltiplos canais de venda (Mercado Livre, Amazon, IUGU) e o ERP Bling, reduzindo as falhas de sincronização a um nível residual.",
      "Implementei processamento assíncrono com Redis e BullMQ, incluindo políticas de backoff exponencial e Dead Letter Queues (DLQ), permitindo reprocessamento automático de eventos com falha sem intervenção manual.",
      "Desenvolvi um motor de dupla validação de idempotência (banco de dados + ERP) para assegurar integridade transacional em cenários de alta concorrência entre plataformas financeiras e o ERP."
    ]
  },
  {
    id: "consultoria",
    role: "Arquiteto de Software & Tech Lead",
    company: "Consultoria B2B / Freelance (em paralelo à atuação CLT)",
    period: "01/2024 – Presente",
    details: [
      "SincroOne (IPaaS Multi-Tenant): desenhei a arquitetura de um middleware de missão crítica com mais de 50 endpoints, aplicando o Padrão Saga e Distributed Lock no Redis para garantir consistência eventual e prevenir condições de corrida.",
      "Dynamic Report Engine: construí um pipeline ETL em memória (TypeScript), orientado a schema, para consolidar relatórios de múltiplas fontes e extrair métricas estratégicas de negócio (LTV, Churn).",
      "SouJus (Plataforma SaaS): desenvolvi backend serverless com automação de pagamentos (Mercado Pago), orquestrando webhooks e geração dinâmica de contratos jurídicos, substituindo um processo até então inteiramente manual."
    ]
  },
  {
    id: "plano",
    role: "Desenvolvedor Full Stack",
    company: "Plano Consultoria",
    period: "12/2022 – 05/2026",
    details: [
      "Liderei a migração dos ambientes legados Lecom da versão 5.30 para 5.60, assegurando a integridade de dados e a continuidade operacional para os clientes atendidos.",
      "Introduzi o ecossistema TypeScript e React Native na empresa, atuando como responsável técnico pelo app Visa Mobi (offline-first), usado por fiscais em inspeções de campo sem conexão à internet.",
      "Construí fluxos de automação (BPM) integrados a robôs em Java e à plataforma Gov.br, processando mais de 200 mil solicitações em um único mês em um dos sistemas atendidos."
    ]
  }
];