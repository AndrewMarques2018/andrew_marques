import type { IconType } from 'react-icons';
import {
  SiReact, SiTypescript, SiNodedotjs, SiNextdotjs, SiNestjs,
  SiPostgresql, SiMysql, SiDocker, SiAmazon, SiGit,
  SiRedis, SiApachekafka, SiPrisma, SiJest
} from 'react-icons/si';

export interface Skill {
  name: string;
  icon: IconType;
}

export const skillsData: Skill[] = [
  // --- Core & Arquitetura ---
  { name: 'TypeScript (Strict)', icon: SiTypescript },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'Node.js', icon: SiNodedotjs },

  // --- Mensageria & Assincronismo ---
  { name: 'Redis / BullMQ', icon: SiRedis },
  { name: 'Kafka', icon: SiApachekafka },

  // --- Banco de Dados & ORM ---
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Prisma ORM', icon: SiPrisma },
  { name: 'MySQL', icon: SiMysql },

  // --- Qualidade & Testes ---
  { name: 'Jest (Testes Unitários)', icon: SiJest },

  // --- Infraestrutura & Cloud ---
  { name: 'Docker', icon: SiDocker },
  { name: 'AWS', icon: SiAmazon },

  // --- Frontend (Visão de Produto) ---
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'React', icon: SiReact },
  { name: 'React Native', icon: SiReact },

  // --- Versionamento ---
  { name: 'Git / CI-CD', icon: SiGit }
];