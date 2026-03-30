import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import {
  SiReact, SiTypescript, SiNodedotjs, SiNextdotjs, SiNestjs,
  SiPostgresql, SiMysql, SiDocker, SiAmazon, SiFirebase,
  SiGit, SiFigma, SiPhp, SiLaravel
} from 'react-icons/si';

export interface Skill {
  name: string;
  icon: IconType;
}

export const skillsData: Skill[] = [
  // --- Core Backend (mais importante) ---
  { name: 'NestJS', icon: SiNestjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'TypeScript', icon: SiTypescript },

  // --- Banco de Dados ---
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MySQL', icon: SiMysql },

  // --- Arquitetura / Infra ---
  { name: 'Docker', icon: SiDocker },
  { name: 'AWS', icon: SiAmazon },

  // --- Frontend (secundário estratégico) ---
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'React', icon: SiReact },

  // --- Mobile ---
  { name: 'React Native', icon: SiReact },

  // --- Integrações / BaaS ---
  { name: 'Firebase', icon: SiFirebase },

  // --- Secundárias ---
  { name: 'Java', icon: FaJava },
  { name: 'PHP', icon: SiPhp },
  { name: 'Laravel', icon: SiLaravel },

  // --- Ferramentas ---
  { name: 'Git', icon: SiGit },
  { name: 'Figma', icon: SiFigma },
];
