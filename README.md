# Portfólio Pessoal de Andrew Marques

Este é o repositório do meu portfólio pessoal, desenvolvido para apresentar minhas habilidades, projetos e trajetória como Engenheiro de Software. O site foi projetado com uma estética moderna e minimalista, focado em performance e em uma experiência de usuário limpa e intuitiva.

**[➡️ Visite o site ao vivo](https://andrewmarques2018.netlify.app/)**

---

## ✨ Funcionalidades

- **Design Responsivo:** Totalmente adaptado para uma experiência perfeita em desktops, tablets e dispositivos móveis.
- **Single Page Application (SPA):** Navegação fluida e rápida, construída com React e React Router.
- **Componentização Robusta:** Arquitetura baseada em componentes, inspirada em conceitos do Atomic Design para máxima reutilização e manutenibilidade.
- **Páginas de Detalhes de Projetos:** Rotas dinâmicas que geram páginas detalhadas para cada projeto, carregando dados de um arquivo central.
- **Header Inteligente:** Navbar fixa que muda de aparência com a rolagem da página.
- **Rolagem Suave:** Navegação interna entre as seções da página de forma suave e elegante.

---

## 🛠️ Stack de Tecnologias

A stack foi escolhida para garantir performance, escalabilidade e uma excelente experiência de desenvolvimento.

- **Frontend:** **React** com **Vite** e **TypeScript**
- **Estilização:** **SCSS** com **CSS Modules**
- **Ícones:** **Lucide React** e **React Icons**
- **Roteamento:** **React Router DOM**
- **Hospedagem & Deploy:** **Netlify** (com Deploy Contínuo)

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para executar o projeto localmente.

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** (ou yarn/pnpm)

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/AndrewMarques2018/andrew_marques.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd andrew_marques
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

### Executando

1. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
2. Abra seu navegador e acesse `http://localhost:5173` (ou a porta indicada no terminal).

### Build

Para gerar a versão de produção otimizada do site:

```bash
npm run build
```
Os arquivos finais estarão na pasta `dist/`. A compilação também gera um HTML próprio para cada projeto e o `sitemap.xml`.

Para mudar o conteúdo, edite `src/data`. Os títulos e as descrições que aparecem no Google ficam em `src/seo/meta.ts`.

---

## 📂 Estrutura de Pastas

O projeto segue uma arquitetura organizada para facilitar a manutenção e escalabilidade:

```
src/
├── assets/         # Imagens, logos e fontes
├── components/     # Componentes React reutilizáveis (layout, ui, sections)
├── data/           # Arquivos .ts que servem como "banco de dados" (projetos, habilidades)
├── pages/          # Componentes de página (Home, ProjectDetail)
├── styles/         # Estilos globais e o arquivo de tema (theme.scss)
├── types/          # Definições de tipos do TypeScript
├── App.tsx         # Componente raiz que define o layout principal
└── main.tsx        # Ponto de entrada da aplicação, onde o React é renderizado
```

---

## 📬 Contato

**Andrew Marques**

- **LinkedIn:** [andrewmarques2018](https://www.linkedin.com/in/andrewmarques2018/)
- **E-mail:** andrewmarques2018@gmail.com