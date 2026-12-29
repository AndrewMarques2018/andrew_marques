import type { Project } from "../types/project";

// A ordem desta lista é a ordem dos cards na página inicial.
export const projectsData: Project[] = [
  {
    id: "middleware-petskin",
    title: "Middleware Petskin: integração de CRM, ERP e pagamentos",
    shortDescription:
      "Middleware em NestJS que leva a venda do CRM ao pagamento, ao ERP e à logística sem digitação manual.",
    description:
      "Antes, cada venda exigia cadastrar o cliente, criar a fatura, enviar o link de pagamento e registrar o pedido no ERP à mão. Hoje a operação move a venda no CRM e o middleware faz o restante: gera e envia o link de pagamento já preenchido, recebe os webhooks, registra o pedido no Bling ERP e aciona e acompanha a logística. A solução integra Kommo, Iugu, Bling, Mandaê e canais de venda como Mercado Livre, Amazon e Magalu.",
    coverImage: "/projects/middleware-petskin/cover.jpg",
    gallery: [
      {
        type: "image",
        path: "/projects/middleware-petskin/painel-auditoria.jpg",
        alt: "Painel de auditoria do middleware com a lista de faturas, a linha do tempo do pedido e os dados de cada etapa"
      },
      {
        type: "image",
        path: "/projects/middleware-petskin/correcao-pedido.jpg",
        alt: "Tela de correção de pedido do middleware, com a linha do tempo e o formulário para corrigir os dados e reprocessar"
      }
    ],
    results: [
      "Trabalho manual por venda reduzido de cerca de 20 minutos para segundos.",
      "Pedidos com falha são corrigidos e reprocessados a partir da etapa em que pararam, inclusive pelo celular.",
      "Cada etapa do pedido fica registrada em logs de auditoria."
    ],
    flow: [
      "A operação move a venda no CRM.",
      "O middleware gera o link de pagamento já preenchido e o envia ao cliente.",
      "O webhook de pagamento confirma a cobrança.",
      "O pedido é registrado no Bling ERP, com verificação de duplicidade no banco e no ERP.",
      "A logística é acionada e a entrega passa a ser acompanhada.",
      "Se uma etapa falha, o sistema tenta de novo. Se ainda assim não resolver, a operação corrige os dados na tela de erros e retoma do ponto em que parou."
    ],
    measurement:
      "estimativa do trabalho manual anterior por venda: 5 minutos de cadastro, 5 de fatura e 10 de registro no ERP. Hoje a operação só move a venda no CRM, o que leva cerca de 3 segundos.",
    privateCode: true,
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis / BullMQ",
      "Prisma ORM",
      "Docker",
      "CI/CD",
      "Webhooks",
      "APIs REST",
      "Padrão Saga",
      "Clean Architecture"
    ],
    period: "Desde mai/2026",
    myRole: "Engenheiro de Software Full Stack",
    challenges:
      "O principal desafio foi manter os dados consistentes quando uma API externa falha no meio do caminho. Organizei o pedido em etapas com o padrão Saga e rollback, processadas em filas Redis/BullMQ com novas tentativas automáticas. A verificação de duplicidade acontece no banco e no ERP, para evitar pedidos e cobranças repetidos. Também criei uma tela de gestão de erros, na qual é possível ver o que falhou, corrigir os dados e retomar o processamento.",
    links: {},
  },
  {
    id: "checkout-petskin",
    title: "Checkout Petskin: Pix, cartão e boleto",
    shortDescription:
      "Checkout em Next.js e NestJS integrado à Iugu, que reúne em um só fluxo funções antes divididas entre quatro plataformas.",
    description:
      "Checkout próprio para as vendas da Petskin, com pagamento por Pix, cartão e boleto. A compra tem três passos (dados, endereço e pagamento), atende pessoa física e jurídica e se adapta ao celular. O checkout aceita links preenchidos automaticamente a partir do CRM e links fixos com vendedor e comissão pré-cadastrados. As vendas seguem para o ERP e o CRM sem redigitação, e os eventos de compra são enviados à Meta para medir campanhas. Um aviso de privacidade permite aceitar ou recusar essa medição.",
    coverImage: "/projects/checkout-petskin/cover.jpg",
    gallery: [
      { type: "image", path: "/projects/checkout-petskin/pagamento-desktop.jpg", alt: "Etapa de pagamento do checkout no computador, com Pix, cartão e boleto" },
      { type: "image", path: "/projects/checkout-petskin/pagamento-celular.jpg", alt: "Etapa de pagamento do checkout no celular" },
      { type: "image", path: "/projects/checkout-petskin/dados-desktop.jpg", alt: "Primeira etapa do checkout, com dados de teste e aviso de privacidade" },
    ],
    results: [
      "Geração do QR Code Pix reduzida de até 14,7 s para cerca de 5 s em testes de carga.",
      "Funções de quatro plataformas reunidas em um só fluxo.",
      "Vendas integradas automaticamente ao ERP e ao CRM."
    ],
    measurement:
      "testes de carga com k6 e Playwright, repetidos no mesmo tipo de cenário antes e depois dos ajustes. São resultados de teste, não de produção.",
    privateCode: true,
    stack: [
      "Next.js",
      "React",
      "NestJS",
      "TypeScript",
      "Iugu",
      "Playwright",
      "k6",
      "Docker",
      "CI/CD",
      "Meta Pixel e Conversions API"
    ],
    period: "Desde mai/2026",
    myRole: "Engenheiro de Software Full Stack",
    challenges:
      "Sob carga, a geração do Pix chegava a 14,7 segundos. Medi o fluxo com k6 e Playwright, ajustei o processamento assíncrono e o tempo caiu para cerca de 5 segundos no mesmo tipo de teste. Na integração com a Meta, combinei Pixel e Conversions API com desduplicação de eventos, para que a mesma compra não seja contada duas vezes.",
    links: {},
  },
  {
    id: "mavix",
    title: "Mavix: SaaS de gestão empresarial com vitrine online",
    shortDescription:
      "SaaS multiempresa em NestJS e Next.js que une vendas, estoque, produção, finanças e uma vitrine personalizável. Em desenvolvimento.",
    description:
      "Mavix é um projeto próprio de gestão empresarial. A primeira edição, Mavix Print, atende empresas de impressão 3D e reúne estoque, compras, vendas, produção e finanças. Cada empresa também tem uma vitrine personalizável de produtos e serviços, e os pedidos entram direto na gestão. O lançamento está previsto para abril de 2027.",
    coverImage: "/projects/mavix/cover.jpg",
    gallery: [
      { type: "image", path: "/projects/mavix/painel-gestor.jpg", alt: "Painel do gestor do Mavix, com vendas, itens para imprimir e resultado financeiro, em ambiente de teste" },
      { type: "image", path: "/projects/mavix/vitrine.jpg", alt: "Vitrine personalizável do Mavix, com marca da loja, coleção em destaque e produtos" },
      { type: "image", path: "/projects/mavix/vitrine-produto.jpg", alt: "Página de produto da vitrine, com variação, quantidade e carrinho" },
      { type: "image", path: "/projects/mavix/pedidos.jpg", alt: "Lista de pedidos do Mavix, com origem na vitrine ou manual, situação e pagamento" },
      { type: "image", path: "/projects/mavix/fila-producao.jpg", alt: "Fila de produção do Mavix, com produtos compostos e reserva de estoque" },
      { type: "image", path: "/projects/mavix/infraestrutura.jpg", alt: "Painel de infraestrutura do Mavix, com métricas da API, do PostgreSQL e do Redis" },
      { type: "image", path: "/projects/mavix/auditoria.jpg", alt: "Registro de auditoria do Mavix, com categoria, usuário, ambiente e data" },
      { type: "image", path: "/projects/mavix/administracao.jpg", alt: "Administração da plataforma Mavix, com empresas e estado dos serviços" },
      { type: "image", path: "/projects/mavix/conta-e-sessoes.jpg", alt: "Gerenciamento de conta, senha, dispositivos e sessões no Mavix" },
      { type: "image", path: "/projects/mavix/login-tema-claro.jpg", alt: "Tela de acesso de uma empresa no Mavix, no tema claro" },
      { type: "image", path: "/projects/mavix/login-administracao.jpg", alt: "Tela de acesso à administração do Mavix, no tema escuro" },
    ],
    resultsTitle: "O que já funciona",
    results: [
      "Vitrine personalizável por empresa, integrada aos pedidos.",
      "Fila de produção que considera o estoque disponível.",
      "Visão financeira com recebimentos, custos e resultado.",
      "Painel interno com métricas, auditoria e backups."
    ],
    stack: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "React Query",
      "Zustand",
      "Jest / Supertest",
      "Docker",
      "GitHub Actions",
      "Sentry",
      "Grafana"
    ],
    period: "Em desenvolvimento (previsão: abr/2027)",
    myRole: "Criador e Engenheiro de Software",
    challenges:
      "Várias empresas usam a mesma aplicação, e os dados de uma nunca podem aparecer para outra. Por isso, os testes unitários, de integração e E2E cobrem o isolamento entre empresas, as regras financeiras e a concorrência. O GitHub Actions roda tipos, lint e testes, e o monitoramento usa Sentry e Grafana.",
    privateCode: true,
    links: {},
  },
  {
    id: "visa-mob",
    title: "Visa Mobi: aplicativo offline para inspeção sanitária",
    shortDescription:
      "Aplicativo React Native para inspeções em campo sem internet, com sincronização posterior com o sistema BPM.",
    description:
      "Aplicativo usado por equipes de inspeção sanitária em locais sem conexão. O fiscal preenche formulários e consulta termos offline. Quando a internet volta, o aplicativo sincroniza os dados com o sistema BPM (Lecom).",
    coverImage: "/projects/visa-mob/Cover.png",
    gallery: [
      { type: "image", path: "/projects/visa-mob/Home.jpeg", alt: "Tela inicial do aplicativo Visa Mobi" },
      { type: "image", path: "/projects/visa-mob/ConsultarTermos.jpeg", alt: "Consulta de termos de inspeção no Visa Mobi" },
      { type: "image", path: "/projects/visa-mob/FormAss.jpeg", alt: "Formulário com assinatura no Visa Mobi" },
      { type: "image", path: "/projects/visa-mob/Login.jpeg", alt: "Tela de login do Visa Mobi" },
      { type: "image", path: "/projects/visa-mob/ReportError.jpeg", alt: "Tela para relatar erros no Visa Mobi" }
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Offline-first",
      "SQLite / armazenamento local",
      "Lecom BPM"
    ],
    period: "2023",
    myRole: "Líder Técnico e Desenvolvedor Mobile",
    challenges:
      "O aplicativo não podia perder dados nem enviar a mesma inspeção duas vezes. Defini a estratégia offline-first, com uma fila que envia os dados em ordem quando há conexão. Os formulários são montados dinamicamente a partir do JSON gerado pelo BPM. Também treinei desenvolvedores durante o projeto.",
    privateCode: true,
    links: {},
  },
  {
    id: "sou-jus",
    title: "SouJus: SaaS para gerar petições",
    shortDescription:
      "Plataforma jurídica em React e Firebase que gera petições a partir de modelos, com assinaturas e pagamentos.",
    description:
      "Plataforma web que automatiza a criação de documentos jurídicos. O advogado preenche os dados, escolhe os modelos e recebe a petição pronta em PDF ou DOCX. O acesso é liberado por planos de assinatura pagos pelo Mercado Pago. Desenvolvi o projeto individualmente, e ele foi entregue e está em uso pelo cliente.",
    coverImage: "/projects/sou-jus/cover.jpg",
    gallery: [
      { type: "video", path: "/projects/sou-jus/demo-gerador-peticoes.mp4", alt: "Demonstração da criação de uma reclamação trabalhista no SouJus, com dados fictícios" },
      { type: "image", path: "/projects/sou-jus/GerenciamentoTemplates.png", alt: "Gerenciamento de modelos de petição no SouJus" },
      { type: "image", path: "/projects/sou-jus/gerenciamento-usuarios.jpg", alt: "Gerenciamento de usuários e permissões no SouJus" }
    ],
    stack: [
      "React",
      "JavaScript",
      "Firebase",
      "Mercado Pago API",
      "Webhooks",
      "Controle de acesso"
    ],
    period: "2024",
    myRole: "Desenvolvedor Full Stack (Freelancer)",
    challenges:
      "O centro do projeto é o motor de modelos, que aceita variáveis, condições e fórmulas para montar cada petição. Nos pagamentos, os webhooks do Mercado Pago atualizam a assinatura e liberam o acesso automaticamente após a confirmação do Pix ou do cartão.",
    privateCode: true,
    links: {},
  },
  {
    id: "conciliation-report",
    title: "Conciliador de relatórios de vendas",
    shortDescription:
      "Ferramenta em TypeScript que cruza relatórios CSV e XLSX, trata duplicidades e calcula LTV e risco de churn.",
    description:
      "Ferramenta que reúne relatórios de pedidos, parcelas e contas a receber em uma planilha única. Ela reconhece o tipo de arquivo, cruza os registros, trata dados ausentes ou repetidos e exporta o resultado para Excel com os campos escolhidos pela pessoa.",
    coverImage: "/projects/conciliador-relatorios/cover.png",
    gallery: [
      { type: "image", path: "/projects/conciliador-relatorios/home.jpg", alt: "Tela inicial do conciliador, com importação automática de relatórios" },
      { type: "image", path: "/projects/conciliador-relatorios/conciliacao.jpg", alt: "Relatórios de pedidos, parcelas e contas a receber carregados para conciliação" },
      { type: "image", path: "/projects/conciliador-relatorios/config.jpg", alt: "Configuração dos campos e da ordem de exportação" },
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "ETL",
      "CSV / XLSX",
      "Análise de dados"
    ],
    period: "2026",
    myRole: "Engenheiro de Software",
    challenges:
      "Cada relatório tem colunas e formatos próprios. Separei as regras de cada formato em schemas, para incluir um novo relatório sem alterar o motor de conciliação. Sobre os dados unificados, o sistema calcula LTV, tempo de inatividade e risco de churn.",
    links: {},
  },
  {
    id: "ecomap",
    title: "EcoMap: mapa de pontos de descarte",
    shortDescription:
      "Plataforma em NestJS e Next.js que mapeia mais de 100 pontos de coleta de resíduos em Fortaleza.",
    description:
      "Projeto acadêmico da UniAteneu que ajuda a população a encontrar pontos de coleta, aprender a descartar resíduos e denunciar irregularidades ambientais. Reúne mapa em Leaflet com filtros por tipo de material, rotas abertas no Google Maps, guia de descarte, denúncias e ranking de participação.",
    coverImage: "/projects/eco-map/hero.jpeg",
    gallery: [
      { type: "image", path: "/projects/eco-map/home-desktop.jpg", alt: "Página inicial do EcoMap no computador" },
      { type: "image", path: "/projects/eco-map/mapa-desktop.jpg", alt: "Mapa de pontos de coleta em Fortaleza no EcoMap" },
      { type: "image", path: "/projects/eco-map/home.jpeg", alt: "Página inicial do EcoMap no celular" },
      { type: "image", path: "/projects/eco-map/mapa.jpeg", alt: "Mapa do EcoMap no celular" },
      { type: "image", path: "/projects/eco-map/guia.jpeg", alt: "Guia de descarte do EcoMap" },
    ],
    stack: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Leaflet",
      "Google Maps",
      "Cloudinary"
    ],
    period: "2026",
    myRole: "Líder Técnico e Desenvolvedor Backend",
    challenges:
      "Liderei uma equipe de seis pessoas até a entrega do MVP e desenvolvi o backend em NestJS, dividido em módulos de autenticação, usuários, denúncias e ranking. As integrações externas ficam isoladas em adaptadores, para não misturar seus detalhes com as regras do sistema.",
    links: {},
  },
  {
    id: "tabelaplus-app",
    title: "Tabela Plus: aplicativo para técnicos de celular",
    shortDescription:
      "Aplicativo Android e iOS em React Native para consultar a compatibilidade entre películas e aparelhos.",
    description:
      "Aplicativo B2B que permite a técnicos de manutenção descobrir rapidamente quais películas servem em cada modelo de aparelho. Ele leva para o celular a consulta que já existia na web e protege o conteúdo contra captura de tela e cópia.",
    coverImage: "/projects/tabela-plus/cover.png",
    gallery: [
      { type: "image", path: "/projects/tabela-plus/auth.jpeg", alt: "Tela de acesso do Tabela Plus" },
      { type: "image", path: "/projects/tabela-plus/home.jpeg", alt: "Tela inicial do Tabela Plus" },
      { type: "image", path: "/projects/tabela-plus/search.jpeg", alt: "Busca de películas compatíveis no Tabela Plus" },
      { type: "image", path: "/projects/tabela-plus/suggestion.jpeg", alt: "Envio de sugestões no Tabela Plus" },
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Axios",
      "React Navigation",
      "EAS Build"
    ],
    period: "Jan/2025 – Fev/2025",
    myRole: "Desenvolvedor Mobile (Freelancer)",
    challenges:
      "O conteúdo é o principal ativo do cliente, então implementei bloqueios nativos de captura de tela e cópia compatíveis com Android e iOS. A comunicação com a API, feita com Axios, trata falhas de rede.",
    privateCode: true,
    links: {
      live: "https://tecnicosdecelular.com.br/tabela-plus/",
    }
  },
  {
    id: "configwave",
    title: "ConfigWave: painel de configurações",
    shortDescription:
      "Projeto de estudo em Vue 3 e TypeScript com tema claro e escuro e cache de requisições.",
    description:
      "Painel de configurações com tema claro e escuro, preferências salvas no navegador e componentes documentados no Storybook.",
    coverImage: "/projects/configwave/cover.png",
    gallery: [
      { type: "image", path: "/projects/configwave/ConfigPage.png", alt: "Página de configurações do ConfigWave" },
      { type: "image", path: "/projects/configwave/LigtMode.png", alt: "ConfigWave no tema claro" },
      { type: "image", path: "/projects/configwave/ConfigTheme.jpeg", alt: "Escolha de tema no ConfigWave" },
    ],
    stack: [
      "Vue 3",
      "TypeScript",
      "TanStack Query",
      "Storybook",
      "PrimeVue",
      "SCSS"
    ],
    period: "Out/2025",
    myRole: "Desenvolvedor Frontend",
    challenges:
      "Usei TanStack Query para guardar respostas em cache e evitar requisições repetidas, e composables próprios para alternar e salvar o tema. Os componentes foram criados de forma isolada no Storybook, separados das regras da aplicação.",
    links: {
      live: "https://sgbr.netlify.app/",
    }
  },
];
