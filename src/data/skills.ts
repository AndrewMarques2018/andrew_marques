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
  // --- Fullstack Web Core ---
  { name: 'React', icon: SiReact },
  { name: 'React Native', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'TypeScript', icon: SiTypescript },

  // --- Backend e Infraestrutura ---
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Docker', icon: SiDocker },
  { name: 'AWS', icon: SiAmazon },
  { name: 'Firebase', icon: SiFirebase },

  // --- Outras stacks (secundárias) ---
  { name: 'Java', icon: FaJava },
  { name: 'PHP', icon: SiPhp },
  { name: 'Laravel', icon: SiLaravel },

  // --- Ferramentas e Design ---
  { name: 'Git', icon: SiGit },
  { name: 'Figma', icon: SiFigma },
];
