/**
 * CADERNO DE DADOS DO PORTFÓLIO
 * Conteúdo separado da interface para facilitar atualizações.
 */
export type Project = {
  number: string; name: string; category: string; description: string;
  stack: string[];
  technologyDetails: { name: string; detail: string }[];
  securityDetails: string[];
  href: string; demoHref: string; previewImage: string; previewAlt: string;
  featured: boolean;
};

/** Cada objeto representa um card. Para adicionar projeto, preencha este modelo. */
export const projects: Project[] = [
  {
    number: "01", name: "Retro Arcade", category: "Plataforma web · Jogos e multiplayer",
    description: "Uma plataforma de jogos retrô para navegador, com partidas solo e multiplayer em tempo real. Inclui autenticação, salas online, ranking e perfil de jogador.",
    stack: ["React 19", "TypeScript", "Node.js", "Express", "Socket.IO", "PostgreSQL"],
    technologyDetails: [
      { name: "React 19 + TypeScript", detail: "Interface componentizada e tipagem estática para organizar a experiência e reduzir erros durante o desenvolvimento." },
      { name: "Node.js + Express", detail: "Camada de servidor e APIs para regras de negócio, autenticação e comunicação com os dados." },
      { name: "Socket.IO", detail: "Comunicação em tempo real para partidas multiplayer e interação entre jogadores." },
      { name: "PostgreSQL + Prisma", detail: "Persistência relacional e acesso aos dados por meio de um ORM tipado." },
      { name: "Zod", detail: "Validação de dados recebidos pela aplicação e pelas rotas." },
    ],
    securityDetails: [
      "Autenticação de jogadores e gerenciamento de acesso às funcionalidades da plataforma.",
      "Validação de entradas no backend para evitar que dados inválidos avancem para as regras de negócio.",
      "Operações de persistência e atualização do ranking passam pela API, evitando confiar apenas nos dados exibidos no navegador.",
    ],
    href: "https://github.com/ricardocamargo0/Retro-Arcade", demoHref: "https://retro-arcade-1.onrender.com/",
    previewImage: "/images/retro-arcade-preview.png", previewAlt: "Página de seleção de jogos do Retro Arcade", featured: true,
  },
  {
    number: "02", name: "E-Wallet", category: "Aplicação web · Finanças pessoais",
    description: "Aplicação demonstrativa para organização financeira, com dashboard, transações, orçamentos e metas. Desenvolvida com atenção à segurança e integridade dos dados.",
    stack: ["React 19", "Vite", "Node.js", "Express", "SQLite", "Zod"],
    technologyDetails: [
      { name: "React 19 + Vite", detail: "Interface reativa e ambiente moderno de desenvolvimento e build para a aplicação web." },
      { name: "Node.js + Express", detail: "Backend responsável pelas APIs, regras de negócio e comunicação com o banco de dados." },
      { name: "SQLite", detail: "Banco de dados relacional leve para armazenar usuários e informações financeiras da demonstração." },
      { name: "Zod", detail: "Validação e definição de esquemas para os dados recebidos pela aplicação." },
    ],
    securityDetails: [
      "Senhas protegidas com hash usando bcrypt, sem armazenamento em texto puro.",
      "Autenticação baseada em cookies HTTP-only e sessões revogáveis.",
      "Proteção contra CSRF nas operações protegidas.",
      "Validação de entradas com Zod para reforçar a integridade dos dados.",
    ],
    href: "https://github.com/ricardocamargo0/Projeto-E-Wallet", demoHref: "https://projeto-e-wallet.vercel.app/",
    previewImage: "/images/e-wallet-dashboard-preview.png", previewAlt: "Dashboard financeiro do E-Wallet", featured: false,
  },
];

/** Tecnologias exibidas na seção de ferramentas, organizadas por área. */
export const technologies = [
  { name: "React", group: "Frontend" }, { name: "TypeScript", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" }, { name: "HTML & CSS", group: "Frontend" },
  { name: "Vite", group: "Frontend" }, { name: "Node.js", group: "Backend" },
  { name: "Express", group: "Backend" }, { name: "REST APIs", group: "Backend" },
  { name: "PostgreSQL", group: "Dados" }, { name: "SQLite", group: "Dados" },
  { name: "Prisma ORM", group: "Dados" }, { name: "Git & GitHub", group: "Ferramentas" },
];

/** Texto e âncora de cada link do menu principal. */
export const navItems = [
  ["Sobre", "#sobre"], ["Tecnologias", "#tecnologias"],
  ["Projetos", "#projetos"], ["Contato", "#contato"],
];
