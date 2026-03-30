import type { Project } from "../types/project";

export const projectsData: Project[] = [
  {
    id: "ecomap",
    title: "EcoMap",
    shortDescription:
      "Plataforma web de geolocalização para descarte consciente com foco em APIs, arquitetura e integração de serviços.",

    description:
      "EcoMap é uma aplicação fullstack desenvolvida com foco em impacto social, permitindo a localização de ecopontos e educação sobre descarte consciente. O projeto foi construído com uma arquitetura modular e escalável, contemplando autenticação, gestão de usuários, denúncias, pontuação e ranking. Além disso, integra serviços externos para geolocalização e armazenamento de arquivos, simulando um ambiente de aplicação real com múltiplas responsabilidades e regras de negócio.",

    coverImage: "/projects/eco-map/hero.jpeg",

    gallery: [
      { type: "image", path: "/projects/eco-map/home.jpeg" },
      { type: "image", path: "/projects/eco-map/mapa.jpeg" },
      { type: "image", path: "/projects/eco-map/guia.jpeg" },
    ],

    stack: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "Google Maps API",
      "Cloudinary",
      "API REST",
    ],

    period: "2026",

    myRole: "Líder Técnico / Desenvolvedor Fullstack",

    challenges:
      "O principal desafio foi estruturar uma arquitetura modular capaz de suportar múltiplos domínios (usuários, ecopontos, denúncias e pontuação) mantendo coesão e baixo acoplamento. Também envolveu a implementação de autenticação com JWT e controle de acesso por roles, além da integração com serviços externos como Google Maps para geolocalização e Cloudinary para upload de imagens. Outro ponto relevante foi a organização e liderança técnica da equipe, definindo responsabilidades, acompanhando entregas e garantindo consistência na evolução do projeto.",

    links: {
      live: "https://projetosustentabilidadefrontend-production.up.railway.app/",
      github: "",
    },
  },
  {
    id: "biologico-blog",
    title: "BioLógico Blog",
    shortDescription:
      "Blog colaborativo onde usuários podem se cadastrar, publicar e explorar artigos sobre o mundo natural.",
    description:
      "Desenvolvido como um desafio técnico, o BioLógico é uma aplicação web completa onde qualquer pessoa pode se cadastrar e compartilhar conteúdo sobre Biologia. A plataforma oferece uma experiência de usuário rica, com um sistema de autenticação completo, gerenciamento de posts (CRUD) com upload de imagens, e uma poderosa ferramenta de exploração que permite aos leitores filtrar artigos por categorias dinâmicas ou realizar buscas textuais para encontrar conteúdo específico.",
    coverImage: "/projects/biologico-blog/hero.png",
    gallery: [
      { type: "image", path: "/projects/biologico-blog/Biologico.png" },
      { type: "image", path: "/projects/biologico-blog/Login.png" },
    ],
    stack: [
      "Laravel",
      "PHP",
      "React",
      "TypeScript",
      "MySQL",
      "JWT",
      "API Rest",
    ],
    period: "Desenvolvido em Out/2024",
    myRole: "Desenvolvedor Full Stack",
    challenges:
      "O desafio principal envolveu a criação de uma arquitetura full-stack coesa. No front-end, a lógica de autenticação com JWT e auto-refresh de tokens via interceptors Axios foi crucial para a segurança e UX. No back-end, além de construir uma API RESTful robusta, um desafio interessante foi a implementação de rotinas de limpeza automáticas via agendador de tarefas (schedule) do Laravel. Isso incluiu a criação de comandos para remover refresh tokens expirados e categorias órfãs (sem posts associados), garantindo a integridade do banco de dados e a manutenibilidade do sistema a longo prazo.",
    links: {
      live: "https://biologico.up.railway.app/",
      github: "https://github.com/AndrewMarques2018/biologico",
    },
  },
  {
  id: "sou-jus",
  title: "SouJus – Plataforma Jurídica SaaS",
  shortDescription: "Plataforma web para automação de documentos jurídicos com geração dinâmica e gestão de assinaturas integrada.",

  description: "SouJus é uma aplicação web desenvolvida para automatizar a geração de documentos jurídicos e gerenciar o acesso de usuários através de planos pagos. O sistema foi construído como uma solução completa, envolvendo frontend, backend e integrações externas, com foco em produtividade, padronização de documentos e controle de acesso baseado em assinatura.",

  coverImage: "/projects/sou-jus/Cover.png",

  gallery: [
    { type: "image", path: "/projects/sou-jus/Cover.png" },
    { type: "video", path: "/projects/sou-jus/NovaReclamacaoTrabalhista.mp4" },
    { type: "image", path: "/projects/sou-jus/GerenciamentoTemplates.png" },
    { type: "image", path: "/projects/sou-jus/GerenciamentoUsuarios.png" }
  ],

  stack: [
    "React",
    "Node.js",
    "Express",
    "Firebase",
    "Mercado Pago",
    "API REST"
  ],

  period: "2024",

  myRole: "Desenvolvedor Fullstack (Arquitetura e Implementação)",

  challenges: "O principal desafio foi projetar o sistema de geração de documentos dinâmicos, permitindo a criação de templates configuráveis com variáveis e regras de negócio, mantendo consistência e flexibilidade. Também envolveu a integração com o Mercado Pago para gerenciamento de assinaturas, incluindo tratamento de webhooks, validação de pagamentos (Pix e cartão) e controle de acesso baseado no status do plano. Além disso, foi necessário estruturar a aplicação de forma modular para suportar evolução contínua e manutenção do sistema.",

  links: {
    live: ""
  }
},
{
  id: "visa-mob",
  title: "Visa Mob – Sistema Mobile Offline-first",
  shortDescription: "Aplicação mobile para inspeções sanitárias com arquitetura offline-first e sincronização com sistema BPM.",

  description: "Visa Mob é uma aplicação mobile desenvolvida para suportar operações de inspeção sanitária em campo, onde não há conectividade. O sistema permite a execução completa de formulários e coleta de dados offline, com sincronização posterior para um sistema BPM, garantindo integridade e continuidade dos processos.",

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
    "TypeScript",
    "Offline-first Architecture",
    "Local Storage",
    "Lecom BPM"
  ],

  period: "2023",

  myRole: "Líder Técnico Mobile / Desenvolvedor React Native",

  challenges: "O principal desafio foi projetar uma arquitetura offline-first confiável, permitindo a execução completa das operações sem conexão. Isso incluiu o desenvolvimento de um motor de renderização dinâmica de formulários baseado em JSON, capaz de interpretar estruturas complexas geradas por um sistema BPM. Outro ponto crítico foi a implementação de um mecanismo de sincronização seguro, garantindo envio consistente dos dados armazenados localmente para o backend assim que a conexão fosse restabelecida, evitando perda ou duplicidade de informações.",

  links: {}
},
  {
    id: "tabelaplus-app",
    title: "Tabela Plus — App Mobile",
    shortDescription:
      "Aplicativo mobile desenvolvido em React Native + Expo que replica e otimiza as principais funcionalidades do site Tabela Plus, oferecendo uma experiência rápida, segura e consistente para técnicos de celular.",
    description:
      "O Tabela Plus é um aplicativo mobile multiplataforma (Android e iOS) desenvolvido em React Native + Expo, projetado para reproduzir e aprimorar as funcionalidades do site tabelaplus.tecnicosdecelular.com.br. O app oferece uma interface fluida e responsiva para consulta de compatibilidades entre películas e modelos de smartphones, com suporte a uso offline limitado e múltiplos recursos de segurança. Entre suas principais funcionalidades estão a listagem de marcas e modelos, organização visual por grupos de compatibilidade, bloqueio de captura de tela e de cópia de conteúdo sensível, além da validação de acesso por token. O projeto apresenta uma arquitetura modular com camadas bem definidas (services, types, mock e components), tipagem rigorosa em TypeScript e integração via Axios. A build foi realizada com EAS Build, garantindo entregas para Android (.apk/.aab) e iOS (.ipa).",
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
      "React Native Paper",
      "React Native Elements (RNEUI)",
      "Axios",
      "EAS Build",
      "Node 18-20",
    ],
    period: "Desenvolvido entre Jan/2025 e Fev/2025",
    myRole: "Desenvolvedor Mobile (Freelancer)",
    challenges:
      "O maior desafio técnico foi reproduzir com fidelidade as políticas de segurança da versão web dentro do ambiente mobile, incluindo bloqueio de screenshots, cópia de conteúdo e inspeção. Além disso, foi necessário estruturar uma arquitetura escalável e fortemente tipada em TypeScript, separando as camadas de lógica, serviços e mock de dados. Outro ponto importante foi otimizar a integração via Axios para simular requisições REST e garantir fluidez mesmo em uso offline limitado. A configuração do EAS Build e a preparação para publicação multiplataforma também demandaram atenção especial, principalmente para compatibilizar dependências nativas com o Expo SDK 52.",
    links: {
      live: "https://tecnicosdecelular.com.br/",
    },
  },
  {
    id: "configwave",
    title: "ConfigWave",
    shortDescription:
      "Aplicação moderna em Vue 3 focada em interface de configurações dinâmicas com tema claro/escuro, integração de componentes PrimeVue e gerenciamento de estado com TanStack Query.",
    description:
      "O ConfigWave foi desenvolvido como um desafio técnico para demonstrar boas práticas em aplicações Vue 3 modernas, combinando arquitetura de componentes bem estruturada, roteamento dinâmico e integração de bibliotecas de UI robustas. A aplicação simula uma tela de configurações inspirada em apps populares como WhatsApp e Instagram, com um menu lateral interativo, múltiplas subpáginas e persistência de preferências do usuário. A interface foi construída com PrimeVue e TailwindCSS, suportando temas claros e escuros com alternância persistente via composable personalizado (useTheme). Além disso, o projeto inclui integração com TanStack Query para simular requisições de dados do perfil do usuário e documentação de componentes isolados no Storybook, garantindo escalabilidade e padronização no desenvolvimento de UI.",
    coverImage: "/projects/configwave/cover.png",
    gallery: [
      { type: "image", path: "/projects/configwave/ConfigPage.png" },
      { type: "image", path: "/projects/configwave/LigtMode.png" },
      { type: "image", path: "/projects/configwave/ConfigTheme.jpeg" },
    ],
    stack: [
      "Vue 3",
      "TypeScript",
      "Vite",
      "PrimeVue",
      "TailwindCSS",
      "TanStack Query",
      "Storybook",
      "LocalStorage",
    ],
    period: "Desenvolvido entre 30/10/2025 e 31/10/2025",
    myRole: "Desenvolvedor Frontend",
    challenges:
      "O principal desafio foi estruturar uma arquitetura Vue modular e escalável, conciliando roteamento dinâmico, componentes reutilizáveis e integração fluida entre PrimeVue e TailwindCSS. A implementação do modo claro/escuro exigiu um composable genérico capaz de sincronizar o tema com o estado global e o localStorage. Outro ponto técnico interessante foi o uso do TanStack Query para simular requisições assíncronas com caching automático e controle de estado reativo, otimizando a UX. Por fim, o Storybook foi usado para documentar e validar visualmente componentes reutilizáveis como ConfigOption, SidebarButton e CustomDialog, reforçando a manutenibilidade e consistência do design system.",
    links: {
      live: "https://sgbr.netlify.app/",
      github: "https://github.com/AndrewMarques2018/sgbr",
    },
  },
];
