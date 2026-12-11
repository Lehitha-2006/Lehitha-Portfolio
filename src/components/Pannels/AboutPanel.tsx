import { User, Download } from 'lucide-react';
import type { ProfileData } from '../../types/portfolio';

interface AboutPanelProps {
  profile: ProfileData;
  onSelectSection: (sectionId: string) => void;
  onDownloadResume: () => void;
}

export function AboutPanel({ profile, onSelectSection, onDownloadResume }: AboutPanelProps) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <User className="w-3.5 h-3.5 text-[#D96B27]" /> Creative Desk &amp; Easel
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {profile.about.headline}
        </h2>
      </div>

      <div className="space-y-3 text-sm text-[#4A3B32] leading-relaxed">
        {profile.about.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* Quick Snapshot Grid */}
      <div className="grid grid-cols-2 gap-3">
        {profile.about.quickFacts.map((fact, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-2xl bg-[#F4EBE0] border border-[#E3D3BE]"
          >
            <div className="text-[11px] font-medium text-[#7A6658]">{fact.label}</div>
            <div className="text-xs sm:text-sm font-bold text-[#2C221E] mt-0.5">
              {fact.value}
            </div>
          </div>
        ))}
      </div>

      {/* Strengths & Creative Skills */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#8B5A2B] mb-2.5">
          Strengths &amp; Creative Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {profile.about.strengths.map((s, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-full bg-[#E8EFE2] border border-[#C9D8BE] text-xs font-semibold text-[#3C5636]"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-2 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onSelectSection('projects')}
          className="px-4 py-2.5 rounded-full bg-[#D96B27] text-white text-xs font-semibold hover:bg-[#B85314] transition-colors"
        >
          Inspect My Projects →
        </button>
        <button
          type="button"
          onClick={onDownloadResume}
          className="px-4 py-2.5 rounded-full bg-[#2C221E] text-[#FAF5EE] text-xs font-semibold hover:bg-[#43342E] transition-colors inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" /> Download Resume
        </button>
      </div>
    </div>
  );
}