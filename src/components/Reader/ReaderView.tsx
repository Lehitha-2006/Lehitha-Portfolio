import { useEffect, useRef } from 'react';
import { AboutSection } from '../../sections/AboutSection';
import { SkillsSection } from '../../sections/SkillsSection';
import { ProjectsSection } from '../../sections/ProjectsSection';
import { AchievementsSection } from '../../sections/AchievementsSection';
import { EducationSection } from '../../sections/EducationSection';
import { ContactSection } from '../../sections/ContactSection';
import type { ProfileData } from '../../types/portfolio';

interface ReaderViewProps {
  profile: ProfileData;
  onDownloadResume: () => void;
}

export function ReaderView({ profile, onDownloadResume }: ReaderViewProps) {
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    readerScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div
      ref={readerScrollRef}
      className="relative z-10 h-full w-full overflow-y-auto scroll-smooth bg-[#EFE4D4] px-4 pt-20 pb-8 sm:px-8 sm:pt-24 lg:px-12"
    >
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:gap-10">
        <AboutSection profile={profile} onDownloadResume={onDownloadResume} />
        <SkillsSection profile={profile} />
        <ProjectsSection profile={profile} />
        <AchievementsSection profile={profile} />
        <EducationSection profile={profile} />
        <ContactSection profile={profile} />
        <footer className="pb-2 pt-1 text-center text-sm text-[#7A6658]">
          {profile.name} · Portfolio
        </footer>
      </main>
    </div>
  );
}