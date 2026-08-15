import type { Project } from "../types/project";
export const projectsData: Project[] = [
  {
    id: "middleware-petskin",
    title: "MiddlewarePetskin (Orquestrador Omnichannel)",
    shortDescription:
      "Middleware B2B Event-Driven para conciliação de vendas, logística e pagamentos em alta disponibilidade.",
    description:
      "Aplicação avançada de integração atuando como ponte resiliente entre múltiplos canais de venda (Mercado Livre, Amazon, Magalu, IUGU, Kommo, Mandaê) e o ERP Bling. Desenvolvida sob o padrão Clean Architecture e Arquitetura Hexagonal, a plataforma captura webhooks, aplica Anti-Corruption Layers (Mappers) para purificar payloads em contratos universais e orquestra fluxos transacionais complexos, automatizando a conciliação de ponta a ponta sem intervenção manual.",
    coverImage: "/projects/middleware-petskin/cover.jpeg", // Sugestão: adicione uma imagem ou logo representativo
    gallery: [
      { type: "image", path: "/projects/middleware-petskin/home.png" }
    ],
    stack: [
      "NestJS",
      "TypeScript (Strict)",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "BullMQ",
      "Docker",
      "Clean Architecture"
    ],
    period: "2026",
    myRole: "Engenheiro de Software Especialista",
    challenges:
      "O maior desafio foi garantir consistência em cenários de alta concorrência e instabilidade de APIs terceiras. Implementei um motor de Idempotência Dupla (banco e ERP) para prevenir duplicidade de faturamento e condições de corrida. O roteamento foi otimizado em O(1) via Provider Registry dinâmico. Para resiliência, estruturei Dead Letter Queues (DLQ) com backoff exponencial via BullMQ, alertas críticos no Slack via Fail-Fast e rastreabilidade total (Event Sourcing) persistida no PostgreSQL.",
    links: {
      live: "",
      github: "", // Mantido privado conforme NDA comercial
    },
  },
  {
    id: "ecomap",
    title: "EcoMap (Plataforma Sustentável)",
    shortDescription:
      "MVP de plataforma baseada na ecofilosofia de Rousseau, com backend modular em NestJS focado em modelagem de domínio.",
    description:
      "EcoMap é uma aplicação fullstack desenvolvida com foco em impacto social, fundamentada na ecofilosofia de Rousseau. Desenvolvida em colaboração com uma equipe acadêmica de 6 pessoas na UniAteneu, a plataforma mapeia mais de 100 pontos de coleta de resíduos em Fortaleza e reúne educação sobre descarte consciente. A arquitetura foi projetada de forma modular, separando contextos claros (autenticação, gestão de usuários, denúncias e ranking) para entregar um MVP coeso e alinhado às regras de negócio da instituição.",
    coverImage: "/projects/eco-map/hero.jpeg",
    gallery: [
      { type: "image", path: "/projects/eco-map/home_pc.jpeg" },
      { type: "image", path: "/projects/eco-map/mapa_pc.jpeg" },
      { type: "image", path: "/projects/eco-map/home.jpeg" },
      { type: "image", path: "/projects/eco-map/mapa.jpeg" },
      { type: "image", path: "/projects/eco-map/guia.jpeg" },
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Next.js",
      "Google Maps API",
      "Cloudinary"
    ],
    period: "2026",
    myRole: "Engenheiro de Software / Tech Lead",
    challenges:
      "O principal desafio foi liderar tecnicamente a equipe de 6 pessoas, garantindo a integração contínua do trabalho multidisciplinar para a entrega do MVP. No backend, o foco foi estruturar o NestJS mantendo coesão e baixo acoplamento sem utilizar mensageria complexa, adequando a solução ao escopo acadêmico. A integração de serviços externos, como a API do Google Maps para geolocalização, demandou a criação de adaptadores isolados para não poluir as regras de domínio do sistema.",
    links: {
      live: "https://projetosustentabilidadefrontend-production.up.railway.app/",
      github: "",
    },
  },
  {
    id: "sou-jus",
    title: "SouJus – SaaS Jurídico",
    shortDescription:
      "Plataforma SaaS B2B com infraestrutura Serverless focada na geração automatizada de contratos e conciliação de pagamentos.",
    description:
      "SouJus é uma plataforma web construída para automatizar a geração de documentos jurídicos. A solução envolve um motor de renderização dinâmico (PDF/DOCX) a partir de templates configuráveis e regras de negócio estritas. O ecossistema atua no modelo SaaS (Software as a Service), gerenciando acesso multi-tenant através de planos de assinatura integrados diretamente a gateways de pagamento.",
    coverImage: "/projects/sou-jus/Cover.png",
    gallery: [
      { type: "image", path: "/projects/sou-jus/Cover.png" },
      { type: "video", path: "/projects/sou-jus/NovaReclamacaoTrabalhista.mp4" },
      { type: "image", path: "/projects/sou-jus/GerenciamentoTemplates.png" },
      { type: "image", path: "/projects/sou-jus/GerenciamentoUsuarios.png" }
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "React",
      "Serverless Architecture",
      "Mercado Pago API",
      "Arquitetura Orientada a Eventos (Webhooks)"
    ],
    period: "2024",
    myRole: "Engenheiro de Software (Arquitetura e Implementação)",
    challenges:
      "O desafio arquitetural central foi desenhar o motor de renderização de documentos, garantindo que variáveis de contexto injetassem dados dinâmicos de forma flexível e segura. A orquestração financeira foi outro ponto crítico: implementei uma arquitetura reativa para consumir Webhooks do Mercado Pago, gerenciando transições de estado assíncronas (Pix, Cartão de Crédito) e assegurando a liberação automática de acessos baseados no status de liquidação (Role-based access).",
    links: {
      live: "",
      github: ""
    }
  },
  {
    id: "visa-mob",
    title: "Visa Mob – Sistema Mobile Offline-first",
    shortDescription:
      "Aplicação mobile resiliente para inspeções sanitárias, projetada com arquitetura offline-first e sincronização assíncrona com sistemas BPM.",
    description:
      "Visa Mob é uma aplicação mobile de missão crítica desenvolvida para suportar operações de inspeção sanitária em campo, utilizada por equipes técnicas em ambiente real de operação onde não há conectividade. O sistema permite a execução ininterrupta de fluxos de coleta de dados e renderização dinâmica de formulários offline. Após o restabelecimento da rede, um motor de sincronização garante a consistência e a submissão dos dados ao sistema BPM corporativo (Lecom).",
    coverImage: "/projects/visa-mob/Cover.png",
    gallery: [
      { type: "image", path: "/projects/visa-mob/Home.jpeg" },
      { type: "image", path: "/projects/visa-mob/ConsultarTermos.jpeg" },
      { type: "image", path: "/projects/visa-mob/FormAss.jpeg" },
      { type: "image", path: "/projects/visa-mob/Login.jpeg" },
      { type: "image", path: "/projects/visa-mob/ReportError.jpeg" }
    ],
    stack: [
      "React Native",
      "TypeScript (Strict)",
      "Offline-first Architecture",
      "Local Storage / SQLite",
      "Lecom BPM",
      "Motor de Sincronização"
    ],
    period: "2023",
    myRole: "Engenheiro de Software Mobile / Líder Técnico",
    challenges:
      "O desafio arquitetural central foi desenhar um mecanismo offline-first confiável para prevenir perda de dados governamentais ou envio duplicado. Implementei um motor de renderização dinâmica de formulários capaz de interpretar árvores complexas de JSON geradas pelo BPM. Desenhei também a fila de sincronização em background, que atua resolvendo conflitos de estado e garantindo que o payload final seja despachado de forma íntegra e sequencial assim que a conexão fosse detectada.",
    links: {
      live: "",
      github: ""
    }
  },
  {
    id: "tabelaplus-app",
    title: "Tabela Plus — App Mobile B2B",
    shortDescription:
      "Aplicativo React Native com forte tipagem e arquitetura modular, focado na segurança e proteção de propriedade intelectual.",
    description:
      "O Tabela Plus é um aplicativo mobile multiplataforma (Android e iOS) focado na consulta rápida de compatibilidade entre películas e modelos de aparelhos para técnicos de manutenção. O projeto reproduz a inteligência do sistema web em um ambiente nativo fluido, priorizando a proteção rigorosa de dados da empresa através do bloqueio de capturas de tela e cópia de conteúdo sensível.",
    coverImage: "/projects/tabela-plus/cover.png",
    gallery: [
      { type: "image", path: "/projects/tabela-plus/auth.jpeg" },
      { type: "image", path: "/projects/tabela-plus/home.jpeg" },
      { type: "image", path: "/projects/tabela-plus/search.jpeg" },
      { type: "image", path: "/projects/tabela-plus/suggestion.jpeg" },
    ],
    stack: [
      "React Native",
      "Expo SDK 52",
      "TypeScript",
      "React Navigation",
      "Axios (Interceptors)",
      "EAS Build",
      "Políticas de Segurança Nativas"
    ],
    period: "Jan/2025 – Fev/2025",
    myRole: "Engenheiro de Software Mobile (Freelancer)",
    challenges:
      "O maior desafio técnico consistiu em isolar o domínio da aplicação, construindo uma arquitetura modularizada (services, types, components) escalável. Para a camada de comunicação (Axios), criei interceptors preparados para lidar com cenários de falha de rede e uso offline limitado. A implementação de bloqueios de segurança (anti-scraping nativo e proteção de tela) exigiu compatibilização minuciosa com o Expo SDK 52, garantindo que o build gerado via EAS fosse íntegro em ambas as plataformas (Android/iOS).",
    links: {
      live: "https://tecnicosdecelular.com.br/",
      github: ""
    }
  },
  {
    id: "configwave",
    title: "ConfigWave (Arquitetura Frontend)",
    shortDescription:
      "Design de arquitetura frontend reativa focada em cache de requisições, persistência de estado e componentização de UI.",
    description:
      "O ConfigWave é uma aplicação que explora conceitos avançados de arquitetura no frontend, focando em roteamento dinâmico, persistência de preferências de usuário e requisições assíncronas cacheadas. Construído sobre o ecossistema Vue 3 com tipagem rigorosa em TypeScript, o projeto atua como um laboratório de boas práticas (Design System componentizado), utilizando TanStack Query para otimização de consultas e SCSS para a estruturação semântica do tema visual claro/escuro.",
    coverImage: "/projects/configwave/cover.png",
    gallery: [
      { type: "image", path: "/projects/configwave/ConfigPage.png" },
      { type: "image", path: "/projects/configwave/LigtMode.png" },
      { type: "image", path: "/projects/configwave/ConfigTheme.jpeg" },
    ],
    stack: [
      "Vue 3",
      "TypeScript",
      "SCSS Modules",
      "PrimeVue",
      "TanStack Query (Caching)",
      "Storybook (Design System)"
    ],
    period: "Out/2025",
    myRole: "Engenheiro de Software Frontend",
    challenges:
      "A complexidade estrutural girou em torno do gerenciamento de estado global combinado com caching assíncrono. O TanStack Query foi implementado para orquestrar requisições e aplicar invalidação inteligente, evitando renderizações desnecessárias. Na camada de UI, desenvolvi composables customizados para a alternância de temas (Dark/Light mode) persistidos localmente. O desenvolvimento foi guiado por componentes isolados e validados no Storybook, abstraindo completamente a camada de estilos (SCSS) da lógica de negócios, garantindo previsibilidade e manutenibilidade.",
    links: {
      live: "https://sgbr.netlify.app/",
      github: "https://github.com/AndrewMarques2018/sgbr",
    }
  },
  {
    id: "conciliation-report",
    title: "Conciliador de Relatórios",
    shortDescription:
      "Pipeline ETL em memória baseado em Schema-Driven Design para consolidação de transações, resolução de conflitos e geração de métricas de BI.",
    description:
      "Motor analítico de processamento e conciliação de dados transacionais multiplataforma desenvolvido em TypeScript puro. O sistema atua como um pipeline ETL em memória, ingerindo relatórios não estruturados e heterogêneos (CSV/XLSX), tratando inconsistências de entidades via Data Coalescing e achatando relacionamentos complexos (1:N) para fornecer planilhas consolidadas e métricas analíticas para equipes de estratégia e negócios.",
    coverImage: "/projects/conciliador-relatorios/cover.png",
    gallery: [
      { type: "image", path: "/projects/conciliador-relatorios/home.png" },
      { type: "image", path: "/projects/conciliador-relatorios/conciliacao.png" },
      { type: "image", path: "/projects/conciliador-relatorios/config.png" },
    ],
    stack: [
      "TypeScript (Strict)",
      "Node.js",
      "ETL Pipeline em Memória",
      "Schema-Driven Architecture",
      "Data Coalescing & Normalização",
      "Business Intelligence (BI)"
    ],
    period: "2026",
    myRole: "Engenheiro de Software (Design de Algoritmos e Arquitetura)",
    challenges:
      "O principal desafio de engenharia foi projetar uma arquitetura declarativa orientada a schemas (Schema-driven), segregando a lógica central do motor das regras de formatação dinâmicas. Foi necessário desenhar algoritmos de alta eficiência para consolidação em memória sobre séries temporais de compras, resolvendo entidades duplicadas, aplicando fallbacks para dados ausentes e calculando de forma precisa métricas cruciais de retenção (LTV, janela de inatividade e risco de Churn) sem sobrecarregar a memória da aplicação.",
    links: {
      live: "",
      github: "" // Privado conforme escopo corporativo
    }
  },
];