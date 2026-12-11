import { GraduationCap, Briefcase } from 'lucide-react';
import type { ProfileData } from '../../types/portfolio';

export function EducationPanel({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <GraduationCap className="w-3.5 h-3.5 text-[#D96B27]" /> Workshop Gallery Wall
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Education &amp; Experience
        </h2>
      </div>

      <div className="relative pl-6 border-l-2 border-[#D8B994] space-y-5">
        {profile.timeline.map((item, idx) => (
          <div
            key={idx}
            className="relative p-4 rounded-2xl bg-[#F5ECE0] border border-[#DFCBB2]"
          >
            <span
              className={`absolute -left-[31px] top-5 w-3.5 h-3.5 rounded-full border-2 border-[#FAF5EE] ${
                item.type === 'experience' ? 'bg-[#5C7C54]' : 'bg-[#D96B27]'
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8B5A2B]">
                {item.type === 'experience' ? (
                  <Briefcase className="w-3.5 h-3.5 text-[#5C7C54]" />
                ) : (
                  <GraduationCap className="w-3.5 h-3.5 text-[#D96B27]" />
                )}
                {item.period}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FAF5EE] border border-[#DFCBB2] text-[11px] font-bold text-[#2C221E]">
                {item.score}
              </span>
            </div>

            <h3 className="text-base font-bold text-[#2C221E] mt-1.5">{item.title}</h3>
            <div className="text-xs font-semibold text-[#5C493E]">{item.organization}</div>

            <ul className="mt-2.5 space-y-1">
              {item.details.map((d, dIdx) => (
                <li key={dIdx} className="text-xs text-[#4A3B32] leading-relaxed">
                  • {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}