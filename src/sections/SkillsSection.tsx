import { Code2 } from 'lucide-react';
import { getSkillCategoryIcon } from '../utils/skillIcons';
import type { ProfileData } from '../types/portfolio';

export function SkillsSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="reader-skills"
      className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
    >
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <Code2 className="h-7 w-7 text-[#D96B27]" />
        <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Technical Skills
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            category: 'Programming Languages',
            icon: 'code',
            color: '#D96B27',
            items: profile.skills.find((group) => group.category === 'Programming Languages')?.items ?? []
          },
          {
            category: 'Frontend Technologies',
            icon: 'layers',
            color: '#5C7C54',
            items: profile.skills.find((group) => group.category === 'Web Technologies')?.items.filter((skill) =>
              ['HTML', 'CSS', 'JavaScript'].includes(skill)
            ) ?? []
          },
          {
            category: 'Backend Technologies',
            icon: 'cpu',
            color: '#7F5539',
            items: profile.skills.find((group) => group.category === 'Web Technologies')?.items.filter((skill) =>
              skill === 'Node.js'
            ) ?? []
          },
          {
            category: 'Databases',
            icon: 'database',
            color: '#9C6644',
            items: profile.skills.find((group) => group.category === 'Databases')?.items ?? []
          },
          {
            category: 'Frameworks & Libraries',
            icon: 'layers',
            color: '#6B705C',
            items: [
              ...(profile.skills.find((group) => group.category === 'Web Technologies')?.items.filter((skill) =>
                skill === 'React'
              ) ?? []),
              ...profile.projects.flatMap((project) => project.tech.filter((technology) => technology === 'Leaflet'))
            ]
          },
          {
            category: 'Tools & Platforms',
            icon: 'wrench',
            color: '#7F5539',
            items: profile.skills.find((group) => group.category === 'Developer Tools')?.items ?? []
          },
          {
            category: 'Other Technical Skills',
            icon: 'cpu',
            color: '#B08968',
            items: [
              ...(profile.skills.find((group) => group.category === 'Core Competencies')?.items ?? []),
              ...profile.projects.flatMap((project) =>
                project.tech.filter((technology) =>
                  ['Machine Learning', 'Natural Language Processing'].includes(technology)
                )
              )
            ]
          }
        ].map((group) => (
          <article key={group.category} className="rounded-2xl border border-[#E3D3BE] bg-[#F5ECE0] p-5 text-center">
            <div className="flex flex-col items-center gap-2">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: group.color }}
              >
                {getSkillCategoryIcon(group.icon)}
              </span>
              <h3 className="text-base font-bold text-[#2C221E]">{group.category}</h3>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#DFCBB2] bg-[#FAF5EE] px-3 py-1.5 text-sm text-[#4A3B32]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}