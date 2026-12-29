import type { IconType } from 'react-icons';
import {
  SiReact, SiTypescript, SiNodedotjs, SiNextdotjs, SiNestjs,
  SiPostgresql, SiMysql, SiDocker, SiGit, SiGithubactions,
  SiRedis, SiPrisma, SiJest, SiSpringboot, SiFirebase, SiSentry, SiGrafana
} from 'react-icons/si';

export interface Skill {
  name: string;
  icon: IconType;
}

export const skillsData: Skill[] = [
  // --- Backend ---
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Java / Spring Boot', icon: SiSpringboot },

  // --- Frontend e mobile ---
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'React Native', icon: SiReact },

  // --- Dados e filas ---
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Prisma ORM', icon: SiPrisma },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'Redis / BullMQ', icon: SiRedis },

  // --- Testes, entrega e monitoramento ---
  { name: 'Jest / Supertest', icon: SiJest },
  { name: 'Docker', icon: SiDocker },
  { name: 'GitHub Actions / CI-CD', icon: SiGithubactions },
  { name: 'Sentry', icon: SiSentry },
  { name: 'Grafana', icon: SiGrafana },
  { name: 'Git', icon: SiGit },
];

// Conceitos e práticas sem ícone próprio, exibidos como etiquetas.
export const practicesData: string[] = [
  'APIs REST', 'Webhooks', 'Integração com ERP e CRM', 'Meios de pagamento', 'Clean Architecture',
  'SOLID', 'Padrão Saga', 'Idempotência', 'Multi-tenancy', 'JWT', 'Playwright', 'k6',
  'Claude Code', 'Codex', 'Gemini', 'GitHub Copilot'
];
