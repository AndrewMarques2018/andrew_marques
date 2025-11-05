import type { Project } from '../types/project';

export const projectsData: Project[] = [
  {
    id: "biologico-blog",
    title: "BioLógico Blog",
    shortDescription: "Blog colaborativo onde usuários podem se cadastrar, publicar e explorar artigos sobre o mundo natural.",
    description: "Desenvolvido como um desafio técnico, o BioLógico é uma aplicação web completa onde qualquer pessoa pode se cadastrar e compartilhar conteúdo sobre Biologia. A plataforma oferece uma experiência de usuário rica, com um sistema de autenticação completo, gerenciamento de posts (CRUD) com upload de imagens, e uma poderosa ferramenta de exploração que permite aos leitores filtrar artigos por categorias dinâmicas ou realizar buscas textuais para encontrar conteúdo específico.", 
    coverImage: "/projects/biologico-blog/hero.png",
    gallery: [
      { "type": "image", "path": "/projects/biologico-blog/Biologico.png" },
      { "type": "image", "path": "/projects/biologico-blog/Login.png" }
    ],
    stack: ["Laravel", "PHP", "React", "TypeScript", "MySQL", "JWT", "API Rest"],
    period: "Desenvolvido em Out/2024",
    myRole: "Desenvolvedor Full Stack",
    challenges: "O desafio principal envolveu a criação de uma arquitetura full-stack coesa. No front-end, a lógica de autenticação com JWT e auto-refresh de tokens via interceptors Axios foi crucial para a segurança e UX. No back-end, além de construir uma API RESTful robusta, um desafio interessante foi a implementação de rotinas de limpeza automáticas via agendador de tarefas (schedule) do Laravel. Isso incluiu a criação de comandos para remover refresh tokens expirados e categorias órfãs (sem posts associados), garantindo a integridade do banco de dados e a manutenibilidade do sistema a longo prazo.", links: {
      live: "https://biologico.up.railway.app/",
      github: "https://github.com/AndrewMarques2018/biologico"
    }
  },
  {
    id: "sou-jus",
    title: "Sou Jus",
    shortDescription: "Plataforma SaaS para advogados que automatiza a geração de documentos jurídicos e integra gestão de pagamentos.",
    description: "O Sou Jus é uma plataforma inovadora que revoluciona a interação entre advogados e clientes, combinando tecnologia de ponta para oferecer soluções jurídicas eficientes. A plataforma é focada em automação, produtividade e usabilidade, com funcionalidades como um painel administrativo completo, geração de documentos com variáveis dinâmicas e um sistema de planos de acesso.",
    coverImage: "/projects/sou-jus/Cover.png",
    gallery: [
      { "type": "image", "path": "/projects/sou-jus/Cover.png" },
      { "type": "video", "path": "/projects/sou-jus/NovaReclamacaoTrabalhista.mp4" },
      { "type": "image", "path": "/projects/sou-jus/GerenciamentoTemplates.png" },
      { "type": "image", "path": "/projects/sou-jus/GerenciamentoUsuarios.png" }
    ],
    stack: ["React", "Node.js", "Express", "Firebase", "Mercado Pago"],
    period: "Desenvolvido em Jan/2024 - Out/2024", // Ajustado para a data atual
    myRole: "Desenvolvedor Full Stack",
    challenges: "O maior desafio técnico foi arquitetar o sistema de geração de documentos automatizados, permitindo que administradores criem modelos com regras personalizadas e pré-visualização em tempo real. Além disso, a integração com a API do Mercado Pago foi complexa, exigindo a implementação de um sistema robusto para gerenciar assinaturas, processar pagamentos via Cartão e Pix, e controlar o acesso dos usuários com base no status do plano através de webhooks seguros.",
    links: {
      live: ""
    }
  },
  {
    id: "visa-mob",
    title: "Visa Mob - App Mobile",
    shortDescription: "Aplicativo mobile offline-first para inspeções sanitárias em campo, desenvolvido em React Native.",
    description: "Liderei o desenvolvimento do Visa Mob, um aplicativo projetado para atender às necessidades dos fiscais da VISA durante inspeções em áreas sem acesso à internet. Fui pioneiro na empresa ao introduzir React Native e TypeScript para este projeto, que permite a geração e o preenchimento de formulários complexos de forma totalmente offline, com os dados sendo armazenados em cache local.",
    coverImage: "/projects/visa-mob/Cover.png",
    gallery: [
      { "type": "image", "path": "/projects/visa-mob/Home.jpeg" },
      { "type": "image", "path": "/projects/visa-mob/ConsultarTermos.jpeg" },
      { "type": "image", "path": "/projects/visa-mob/FormAss.jpeg" },
      { "type": "image", "path": "/projects/visa-mob/Login.jpeg" },
      { "type": "image", "path": "/projects/visa-mob/ReportError.jpeg" },
    ],
    stack: ["React Native", "TypeScript", "Offline-first", "Lecom (BPM)"],
    period: "Desenvolvido em 2023", // Ajuste se necessário
    myRole: "Líder de Desenvolvimento Mobile / Desenvolvedor React Native",
    challenges: "O principal desafio técnico foi projetar uma arquitetura offline-first robusta. Isso envolveu o desenvolvimento de um motor de renderização de formulários dinâmicos, capaz de interpretar um JSON complexo (gerado via SQL a partir de um BPM) para criar campos, regras de obrigatoriedade e validações sem conexão com a internet. Outro desafio significativo foi criar um sistema de sincronização confiável, que submete os formulários armazenados em cache para a plataforma Lecom de forma segura e íntegra assim que a conectividade é restabelecida.",
    links: {}
  },
  {
    id: "tabelaplus-app",
    title: "Tabela Plus — App Mobile",
    shortDescription: "Aplicativo mobile desenvolvido em React Native + Expo que replica e otimiza as principais funcionalidades do site Tabela Plus, oferecendo uma experiência rápida, segura e consistente para técnicos de celular.",
    description: "O Tabela Plus é um aplicativo mobile multiplataforma (Android e iOS) desenvolvido em React Native + Expo, projetado para reproduzir e aprimorar as funcionalidades do site tabelaplus.tecnicosdecelular.com.br. O app oferece uma interface fluida e responsiva para consulta de compatibilidades entre películas e modelos de smartphones, com suporte a uso offline limitado e múltiplos recursos de segurança. Entre suas principais funcionalidades estão a listagem de marcas e modelos, organização visual por grupos de compatibilidade, bloqueio de captura de tela e de cópia de conteúdo sensível, além da validação de acesso por token. O projeto apresenta uma arquitetura modular com camadas bem definidas (services, types, mock e components), tipagem rigorosa em TypeScript e integração via Axios. A build foi realizada com EAS Build, garantindo entregas para Android (.apk/.aab) e iOS (.ipa).",
    coverImage: "/projects/tabela-plus/cover.png",
    gallery: [
      { "type": "image", "path": "/projects/tabela-plus/auth.jpeg" },
      { "type": "image", "path": "/projects/tabela-plus/home.jpeg" },
      { "type": "image", "path": "/projects/tabela-plus/search.jpeg" },
      { "type": "image", "path": "/projects/tabela-plus/suggestion.jpeg" },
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
      "Node 18-20"
    ],
    period: "Desenvolvido entre Jan/2025 e Fev/2025",
    myRole: "Desenvolvedor Mobile (Freelancer)",
    challenges: "O maior desafio técnico foi reproduzir com fidelidade as políticas de segurança da versão web dentro do ambiente mobile, incluindo bloqueio de screenshots, cópia de conteúdo e inspeção. Além disso, foi necessário estruturar uma arquitetura escalável e fortemente tipada em TypeScript, separando as camadas de lógica, serviços e mock de dados. Outro ponto importante foi otimizar a integração via Axios para simular requisições REST e garantir fluidez mesmo em uso offline limitado. A configuração do EAS Build e a preparação para publicação multiplataforma também demandaram atenção especial, principalmente para compatibilizar dependências nativas com o Expo SDK 52.",
    links: {
      live: "https://tecnicosdecelular.com.br/",
    }
  },
  {
    id: "configwave",
    title: "ConfigWave",
    shortDescription: "Aplicação moderna em Vue 3 focada em interface de configurações dinâmicas com tema claro/escuro, integração de componentes PrimeVue e gerenciamento de estado com TanStack Query.",
    description: "O ConfigWave foi desenvolvido como um desafio técnico para demonstrar boas práticas em aplicações Vue 3 modernas, combinando arquitetura de componentes bem estruturada, roteamento dinâmico e integração de bibliotecas de UI robustas. A aplicação simula uma tela de configurações inspirada em apps populares como WhatsApp e Instagram, com um menu lateral interativo, múltiplas subpáginas e persistência de preferências do usuário. A interface foi construída com PrimeVue e TailwindCSS, suportando temas claros e escuros com alternância persistente via composable personalizado (useTheme). Além disso, o projeto inclui integração com TanStack Query para simular requisições de dados do perfil do usuário e documentação de componentes isolados no Storybook, garantindo escalabilidade e padronização no desenvolvimento de UI.",
    coverImage: "/projects/configwave/cover.png",
    gallery: [
      { "type": "image", "path": "/projects/configwave/ConfigPage.png" },
      { "type": "image", "path": "/projects/configwave/LigtMode.png" },
      { "type": "image", "path": "/projects/configwave/ConfigTheme.jpeg" }
    ],
    stack: ["Vue 3", "TypeScript", "Vite", "PrimeVue", "TailwindCSS", "TanStack Query", "Storybook", "LocalStorage"],
    period: "Desenvolvido entre 30/10/2025 e 31/10/2025",
    myRole: "Desenvolvedor Frontend",
    challenges: "O principal desafio foi estruturar uma arquitetura Vue modular e escalável, conciliando roteamento dinâmico, componentes reutilizáveis e integração fluida entre PrimeVue e TailwindCSS. A implementação do modo claro/escuro exigiu um composable genérico capaz de sincronizar o tema com o estado global e o localStorage. Outro ponto técnico interessante foi o uso do TanStack Query para simular requisições assíncronas com caching automático e controle de estado reativo, otimizando a UX. Por fim, o Storybook foi usado para documentar e validar visualmente componentes reutilizáveis como ConfigOption, SidebarButton e CustomDialog, reforçando a manutenibilidade e consistência do design system.",
    links: {
      live: "https://sgbr.netlify.app/",
      github: "https://github.com/AndrewMarques2018/sgbr"
    }
  },
];