import { motion, AnimatePresence } from 'framer-motion';
import { User, FolderKanban, BookOpen, Trophy, GraduationCap, Mail } from 'lucide-react';

interface StationDockProps {
  visible: boolean;
  activeSection: string | null;
  onSelectSection: (sectionId: string) => void;
}

const DOCK_STATIONS = [
  { id: 'about', label: 'Desk • About', icon: User },
  { id: 'projects', label: 'Monitor • Projects', icon: FolderKanban },
  { id: 'skills', label: 'Bookshelf • Skills', icon: BookOpen },
  { id: 'achievements', label: 'Trophies • Awards', icon: Trophy },
  { id: 'education', label: 'Wall • Education', icon: GraduationCap },
  { id: 'contact', label: 'Corner • Contact', icon: Mail }
];

export function StationDock({ visible, activeSection, onSelectSection }: StationDockProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[94vw] max-w-3xl"
        >
          <div className="bg-[#FAF5EE]/90 backdrop-blur-xl border border-[#DFCBB2] rounded-2xl sm:rounded-full px-3 py-2 shadow-lg flex items-center justify-between gap-1 overflow-x-auto">
            {DOCK_STATIONS.map((station) => {
              const Icon = station.icon;
              const active = activeSection === station.id;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => onSelectSection(station.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#D96B27] text-white shadow-sm'
                      : 'text-[#4A3B32] hover:bg-[#EFE4D4] hover:text-[#2C221E]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{station.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}