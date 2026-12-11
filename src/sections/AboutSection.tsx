import { Sparkles as SparklesIcon, Mail, Download } from 'lucide-react';
import { PROFILE_IMAGE_SRC } from '../data/profileData';
import type { ProfileData } from '../types/portfolio';

interface AboutSectionProps {
  profile: ProfileData;
  onDownloadResume: () => void;
}

export function AboutSection({ profile, onDownloadResume }: AboutSectionProps) {
  return (
    <section
      id="reader-about"
      className="scroll-mt-20 flex min-h-[calc(100dvh-7rem)] w-full items-center justify-center"
    >
      <article className="w-full rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 px-6 py-10 text-center shadow-lg sm:px-10 sm:py-12 lg:px-14">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE4D4] px-3 py-1 text-xs font-semibold text-[#8B5A2B]">
          <SparklesIcon className="h-3.5 w-3.5 text-[#D96B27]" />
          {profile.badgeLabel}
        </span>
        <div className="relative mx-auto mt-6 aspect-square h-36 w-36 overflow-hidden rounded-full border-4 border-[#FAF5EE] shadow-md ring-1 ring-[#DFCBB2] transition-transform duration-300 hover:scale-105 sm:h-40 sm:w-40">
          <img
            src={PROFILE_IMAGE_SRC}
            alt={profile.name}
            width={768}
            height={1024}
            loading="lazy"
            decoding="async"
            className="h-full w-full origin-top scale-110 object-cover object-top"
          />
        </div>
        <h1 className="mt-5 text-4xl font-bold text-[#2C221E] sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          About Me
        </h1>
        <h2 className="mt-3 text-xl font-bold text-[#8B5A2B] sm:text-2xl">{profile.name}</h2>
        <p className="mt-2 text-base font-semibold text-[#D96B27] sm:text-lg">{profile.role}</p>
        <p className="mx-auto mt-5 max-w-4xl text-base leading-8 text-[#4A3B32] sm:text-lg">
          {profile.tagline}
        </p>
        <h3 className="mt-7 text-lg font-bold text-[#2C221E] sm:text-xl">{profile.about.headline}</h3>
        <div className="mx-auto mt-4 max-w-4xl space-y-4 text-base leading-8 text-[#4A3B32] sm:text-lg">
          {profile.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {['Software Development', 'Data Engineering', 'Machine Learning'].map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-[#DFCBB2] bg-[#EFE4D4] px-4 py-2 text-sm font-semibold text-[#5C493E]"
            >
              {interest}
            </span>
          ))}
        </div>
        <div className="mt-7 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {profile.about.quickFacts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-[#E3D3BE] bg-[#F5ECE0] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#8B5A2B]">{fact.label}</p>
              <p className="mt-1 text-sm font-semibold text-[#2C221E]">{fact.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-7">
          <h3 className="text-base font-bold text-[#2C221E]">Strengths &amp; Creative Skills</h3>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {profile.about.strengths.map((strength) => (
              <span
                key={strength}
                className="rounded-full border border-[#DFCBB2] bg-[#EFE4D4] px-3 py-1.5 text-sm font-medium text-[#5C493E]"
              >
                {strength}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B85314]"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8C3A5] bg-[#EFE4D4] px-5 py-3 text-sm font-semibold text-[#2C221E] transition-colors hover:bg-[#E3D2BC]"
          >
            <Download className="h-4 w-4 text-[#8B5A2B]" />
            Download Resume
          </button>
        </div>
      </article>
    </section>
  );
}