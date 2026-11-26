import type { ComponentType } from 'react';
import {
  SiReact, SiJavascript, SiFirebase, SiLinux, SiPython,
  SiThreedotjs, SiGreensock, SiTailwindcss, SiNodedotjs,
  SiGit, SiHtml5, SiTypescript, SiNextdotjs, SiElectron,
  SiVite, SiFramer, SiWebgl, VscCode, FaCss3Alt
} from '@/components/brandIcons';

interface Skill {
  name: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  category: string;
}

export const SKILLS: Skill[] = [
  { name: 'JavaScript', icon: SiJavascript, category: 'language' },
  { name: 'TypeScript', icon: SiTypescript, category: 'language' },
  { name: 'Python', icon: SiPython, category: 'language' },
  { name: 'HTML5', icon: SiHtml5, category: 'language' },
  { name: 'CSS3', icon: FaCss3Alt, category: 'language' },
  { name: 'React', icon: SiReact, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, category: 'frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, category: 'frontend' },
  { name: 'Three.js', icon: SiThreedotjs, category: 'creative' },
  { name: 'WebGL', icon: SiWebgl, category: 'creative' },
  { name: 'GSAP', icon: SiGreensock, category: 'creative' },
  { name: 'Framer Motion', icon: SiFramer, category: 'creative' },
  { name: 'Node.js', icon: SiNodedotjs, category: 'backend' },
  { name: 'Firebase (Firestore)', icon: SiFirebase, category: 'backend' },
  { name: 'Electron', icon: SiElectron, category: 'backend' },
  { name: 'Git', icon: SiGit, category: 'tools' },
  { name: 'Linux', icon: SiLinux, category: 'tools' },
  { name: 'Vite', icon: SiVite, category: 'tools' },
  { name: 'VS Code', icon: VscCode, category: 'tools' },
];
