import { Terminal, Layers, Database, Wrench, Cpu, Palette } from 'lucide-react';

export function getSkillCategoryIcon(type: string) {
  switch (type) {
    case 'code':
      return <Terminal className="w-4 h-4" />;
    case 'layers':
      return <Layers className="w-4 h-4" />;
    case 'database':
      return <Database className="w-4 h-4" />;
    case 'wrench':
      return <Wrench className="w-4 h-4" />;
    case 'cpu':
      return <Cpu className="w-4 h-4" />;
    default:
      return <Palette className="w-4 h-4" />;
  }
}