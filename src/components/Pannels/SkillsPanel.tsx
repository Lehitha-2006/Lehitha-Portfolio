import { BookOpen } from 'lucide-react';
import { getSkillCategoryIcon } from '../../utils/skillIcons';
import type { ProfileData } from '../../types/portfolio';

export function SkillsPanel({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5 text-[#D96B27]" /> Technical Bookshelf
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Skills &amp; Technical Library
        </h2>
        <p className="text-xs text-[#6C584C] mt-1">
          Organized by core engineering disciplines, languages, and development tools.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {profile.skills.map((group, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-[#F5ECE0] border border-[#DFCBB2] space-y-3"
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: group.color }}
              >
                {getSkillCategoryIcon(group.icon)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2C221E]">{group.category}</h3>
                <p className="text-[11px] text-[#7A6658]">
                  {group.items.length} competencies
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E3D3BE] text-xs font-semibold text-[#2C221E] shadow-[0_1px_2px_rgba(44,34,30,0.04)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}