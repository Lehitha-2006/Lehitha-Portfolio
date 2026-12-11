import { Trophy, Award, CheckCircle2 } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

export function AchievementsSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="reader-achievements"
      className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
    >
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <Trophy className="h-7 w-7 text-[#D96B27]" />
        <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Achievements
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {profile.achievements.highlights.map((highlight) => (
          <article key={highlight} className="rounded-2xl border border-[#E3D3BE] bg-[#F5ECE0] p-5 text-center">
            <Award className="mx-auto h-5 w-5 text-[#D96B27]" />
            <p className="mt-3 text-base leading-7 text-[#4A3B32]">{highlight}</p>
          </article>
        ))}
      </div>
      <h3 className="mt-10 text-center text-2xl font-bold text-[#2C221E]" style={{ fontFamily: "'Playfair Display', serif" }}>
        Certifications
      </h3>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profile.achievements.certifications.map((certification) => (
          <article
            key={`${certification.issuer}-${certification.title}`}
            className="rounded-2xl border border-[#E3D3BE] bg-[#F5ECE0] p-5 text-center"
          >
            <CheckCircle2 className="mx-auto h-5 w-5 text-[#5C7C54]" />
            <p className="mt-3 text-base font-bold text-[#2C221E]">{certification.title}</p>
            <p className="mt-1 text-sm text-[#6C584C]">{certification.issuer}</p>
            <span className="mt-3 inline-flex rounded-full bg-[#EFE4D4] px-3 py-1 text-xs font-semibold text-[#8B5A2B]">
              {certification.tag}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}