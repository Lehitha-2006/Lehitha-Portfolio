import { motion, AnimatePresence } from 'framer-motion';
import { Compass, FolderKanban, Download, Code2, Terminal } from 'lucide-react';
import { LINKEDIN_URL, PROFILE_IMAGE_SRC } from '../../data/profileData';
import { GitHubMark, LinkedInMark } from '../UI/BrandMarks';
import type { ProfileData } from '../../types/portfolio';

interface HeroOverlayProps {
  visible: boolean;
  profile: ProfileData;
  onEnterWorkshop: () => void;
  onSelectSection: (sectionId: string) => void;
  onDownloadResume: () => void;
}

export function HeroOverlay({
  visible,
  profile,
  onEnterWorkshop,
  onSelectSection,
  onDownloadResume
}: HeroOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-30 pointer-events-none flex flex-col justify-between overflow-y-auto p-5 sm:p-8 lg:p-12"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-5 top-20 z-10 h-48 w-36 rounded-[50%] bg-gradient-to-br from-[#F4A261] via-[#D96B27] to-[#F3D0B7] p-[4px] shadow-[0_24px_54px_rgba(44,34,30,0.28)] md:right-6 md:top-1/2 md:h-72 md:w-52 md:-translate-y-1/2 lg:right-12 lg:h-96 lg:w-72"
          >
            <div className="h-full w-full overflow-hidden rounded-[50%] bg-[#2C221E] p-1.5">
              <img
                src={PROFILE_IMAGE_SRC}
                alt={`${profile.name} portrait`}
                width={768}
                height={1024}
                decoding="async"
                className="h-full w-full rounded-[50%] object-cover object-[50%_20%]"
              />
            </div>
          </motion.div>
          {/* Left-Aligned Editorial Introduction Card (Leaves Center/Right Open for 3D Studio) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="pointer-events-auto mt-[16rem] max-w-md lg:max-w-lg bg-[#FAF5EE]/82 backdrop-blur-xl border border-[#DFCBB2]/90 rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(74,47,24,0.12)] md:mt-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE4D4] border border-[#DEC9AF] text-[11px] font-semibold text-[#7A4B26]">
              <span className="w-2 h-2 rounded-full bg-[#5C7C54]" />
              Interactive 3D Creative Workshop
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#2C221E] leading-[1.12] mt-3.5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {profile.name}
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-[#D96B27] mt-2 leading-snug">
              {profile.role}
            </p>

            <p className="text-xs sm:text-[13.5px] text-[#4A3B32] mt-3 leading-relaxed">
              &ldquo;{profile.tagline}&rdquo;
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <button
                type="button"
                onClick={onEnterWorkshop}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D96B27] hover:bg-[#B85314] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#D96B27]/25 transition-all hover:scale-[1.02]"
              >
                <Compass className="w-4 h-4" />
                Enter My Workshop
              </button>

              <button
                type="button"
                onClick={() => onSelectSection('projects')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2C221E] hover:bg-[#43342E] text-[#FAF5EE] text-xs sm:text-sm font-semibold transition-all"
              >
                <FolderKanban className="w-4 h-4 text-[#F4A261]" />
                View My Projects
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#EFE4D4] hover:bg-[#E3D2BC] text-[#2C221E] border border-[#D8C3A5] text-xs font-semibold transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#8B5A2B]" />
                Download Resume
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center justify-between pt-4 mt-5 border-t border-[#E6D7C3]">
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={profile.socials.github}
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-full bg-[#EFE4D4] hover:bg-[#D96B27] text-[#2C221E] hover:text-white transition-colors"
                >
                  <GitHubMark className="w-4 h-4" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-full bg-[#EFE4D4] hover:bg-[#D96B27] text-[#2C221E] hover:text-white transition-colors"
                >
                  <LinkedInMark className="w-4 h-4" />
                </a>
                <a
                  href={profile.socials.codechef}
                  rel="noopener noreferrer"
                  aria-label="CodeChef Profile"
                  className="p-2 rounded-full bg-[#EFE4D4] hover:bg-[#D96B27] text-[#2C221E] hover:text-white transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                </a>
                <a
                  href={profile.socials.leetcode}
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="p-2 rounded-full bg-[#EFE4D4] hover:bg-[#D96B27] text-[#2C221E] hover:text-white transition-colors"
                >
                  <Terminal className="w-4 h-4" />
                </a>
              </div>

              <span className="text-[11px] text-[#7A6658] font-medium">
                Drag to orbit • Click objects to explore
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}