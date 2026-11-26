export interface TerminalCommand {
  command: string;
  output: string;
}

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  {
    command: '$ whoami',
    output: 'Creative Technologist & Full-Stack Developer — Chandigarh, India.',
  },
  {
    command: '$ cat focus.txt',
    output: 'Core Focus: WebGL & 3D Web Graphics, Voxel Game Engines, Cloud Systems & Firebase, Android Ecosystem.',
  },
  {
    command: '$ cat philosophy.txt',
    output: '"Pushing browser boundaries to rival native performance through elegant engineering."',
  },
  {
    command: '$ cat current.txt',
    output: 'Architecting BlockCraft and LinkDrop.io.',
  },
];
