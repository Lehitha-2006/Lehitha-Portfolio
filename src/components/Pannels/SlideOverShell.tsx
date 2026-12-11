import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { CAMERA_VIEWS } from '../../data/cameraData';
import { AboutPanel } from './AboutPanel';
import { ProjectsPanel } from './ProjectsPanel';
import { SkillsPanel } from './SkillsPanel';
import { AchievementsPanel } from './AchievementsPanel';
import { EducationPanel } from './EducationPanel';
import { ContactPanel } from './ContactPanel';
import type { ProfileData } from '../../types/portfolio';

interface SlideOverShellProps {
  activeSection: string | null;
  profile: ProfileData;
  onResetView: () => void;
  onSelectSection: (sectionId: string) => void;
  onDownloadResume: () => void;
}

export function SlideOverShell({
  activeSection,
  profile,
  onResetView,
  onSelectSection,
  onDownloadResume
}: SlideOverShellProps) {
  return (
    <AnimatePresence>
      {activeSection && (
        <motion.aside
          key={activeSection}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="fixed top-16 bottom-16 right-3 sm:right-6 z-40 w-[94vw] sm:w-[490px] lg:w-[540px] bg-[#FAF5EE]/94 backdrop-blur-2xl border border-[#DFCBB2] rounded-3xl shadow-[0_24px_60px_rgba(44,34,30,0.22)] flex flex-col overflow-hidden"
        >
          {/* Panel Header */}
          <div className="px-6 py-4 bg-[#F3E9DC]/90 border-b border-[#E3D3BE] flex items-center justify-between">
            <button
              type="button"
              onClick={onResetView}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A4B26] hover:text-[#D96B27] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Workshop
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5A2B]">
                {CAMERA_VIEWS[activeSection]?.label}
              </span>
              <button
                type="button"
                onClick={onResetView}
                aria-label="Close Panel"
                className="p-1.5 rounded-full bg-[#FAF5EE] hover:bg-[#2C221E] text-[#2C221E] hover:text-white border border-[#DFCBB2] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Panel Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-6">
            {activeSection === 'about' && (
              <AboutPanel
                profile={profile}
                onSelectSection={onSelectSection}
                onDownloadResume={onDownloadResume}
              />
            )}
            {activeSection === 'projects' && <ProjectsPanel profile={profile} />}
            {activeSection === 'skills' && <SkillsPanel profile={profile} />}
            {activeSection === 'achievements' && <AchievementsPanel profile={profile} />}
            {activeSection === 'education' && <EducationPanel profile={profile} />}
            {activeSection === 'contact' && <ContactPanel profile={profile} />}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}