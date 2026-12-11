import { GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

export function EducationSection({ profile }: { profile: ProfileData }) {
  return (
    <>
      <section
        id="reader-education"
        className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
      >
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <GraduationCap className="h-7 w-7 text-[#D96B27]" />
          <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Education
          </h2>
        </div>
        <div className="mx-auto max-w-4xl space-y-5">
          {profile.timeline
            .filter((item) => item.type === 'education')
            .map((item) => (
              <article key={`${item.title}-${item.period}`} className="relative border-l-2 border-[#D8C3A5] pl-5 sm:pl-6">
                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#D96B27]" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#2C221E]">{item.title}</h3>
                    <p className="mt-1 text-base text-[#5C493E]">{item.organization}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-semibold text-[#8B5A2B]">{item.period}</p>
                    <p className="mt-1 text-sm font-semibold text-[#2C221E]">{item.score}</p>
                  </div>
                </div>
                {item.details.map((detail) => (
                  <p key={detail} className="mt-2 text-base leading-7 text-[#4A3B32]">
                    {detail}
                  </p>
                ))}
              </article>
            ))}
        </div>
      </section>

      <section
        id="reader-experience"
        className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
      >
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <Briefcase className="h-7 w-7 text-[#D96B27]" />
          <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Experience / Internships
          </h2>
        </div>
        <div className="mx-auto max-w-4xl space-y-5">
          {profile.timeline
            .filter((item) => item.type === 'experience')
            .map((item) => (
              <article key={`${item.title}-${item.organization}`} className="relative border-l-2 border-[#D8C3A5] pl-5 sm:pl-6">
                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#D96B27]" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#2C221E]">{item.title}</h3>
                    <p className="text-base font-semibold text-[#8B5A2B]">Technical Hub · Software Quality Assurance</p>
                  </div>
                  <span className="rounded-full bg-[#EFE4D4] px-3 py-1 text-sm font-semibold text-[#5C493E]">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-base leading-7 text-[#4A3B32]">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5C7C54]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
        </div>
      </section>
    </>
  );
}