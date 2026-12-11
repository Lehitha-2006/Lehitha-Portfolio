import { Trophy, Award } from 'lucide-react';
import { AnimatedCounter } from '../UI/AnimatedCounter';
import type { ProfileData } from '../../types/portfolio';

export function AchievementsPanel({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <Trophy className="w-3.5 h-3.5 text-[#D96B27]" /> Trophy &amp; Certification Shelf
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Achievements &amp; Certifications
        </h2>
      </div>

      {/* Animated Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {profile.achievements.counters.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-[#2C221E] text-[#FAF5EE] flex flex-col justify-between"
          >
            <div className="text-2xl font-bold text-[#F4A261]">
              <AnimatedCounter
                target={item.value}
                prefix={item.prefix || ''}
                suffix={item.suffix || ''}
              />
            </div>
            <div className="mt-2">
              <div className="text-xs font-bold leading-snug">{item.label}</div>
              <div className="text-[10px] text-[#D8C3A5] mt-0.5">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Highlights */}
      <div className="p-4 rounded-2xl bg-[#F5ECE0] border border-[#DFCBB2] space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#8B5A2B]">
          Competitive Coding &amp; Hackathon Milestones
        </h3>
        {profile.achievements.highlights.map((h, idx) => (
          <div key={idx} className="flex items-start gap-2.5 text-xs text-[#2C221E]">
            <Award className="w-4 h-4 text-[#D96B27] shrink-0 mt-0.5" />
            <span className="leading-relaxed">{h}</span>
          </div>
        ))}
      </div>

      {/* Verified Certifications */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#8B5A2B]">
          Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {profile.achievements.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[#FAF5EE] border border-[#DFCBB2] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#D96B27] uppercase tracking-wide">
                  {cert.issuer}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#E8EFE2] text-[#3C5636] text-[10px] font-semibold">
                  {cert.tag}
                </span>
              </div>
              <div className="text-sm font-bold text-[#2C221E] mt-2">{cert.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}