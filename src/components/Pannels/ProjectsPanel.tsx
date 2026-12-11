import { FolderKanban, CheckCircle2, ExternalLink } from 'lucide-react';
import { ProjectVisualCard } from '../UI/ProjectVisualCard';
import { GitHubMark } from '../UI/BrandMarks';
import type { ProfileData } from '../../types/portfolio';

export function ProjectsPanel({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <FolderKanban className="w-3.5 h-3.5 text-[#D96B27]" /> Computer Workstation
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Featured Engineering Projects
        </h2>
        <p className="text-xs text-[#6C584C] mt-1">
          Practical applications built across full-stack web development, machine learning, and NLP.
        </p>
      </div>

      <div className="space-y-5">
        {profile.projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl bg-[#F5ECE0] border border-[#DFCBB2] p-5 space-y-4 shadow-sm"
          >
            <ProjectVisualCard type={project.visualType} accent={project.accent} />

            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#2C221E]">{project.title}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FAF5EE] border border-[#DFCBB2] text-[10px] font-semibold text-[#8B5A2B]">
                  {project.context}
                </span>
              </div>
              <p className="text-xs text-[#4A3B32] mt-1.5 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Technology Stack Badges */}
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF5EE] border border-[#E3D3BE] text-[11px] font-semibold text-[#2C221E]"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Key Highlights */}
            <ul className="space-y-1.5">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-[#4A3B32] leading-relaxed"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5C7C54] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Repository & Live Demo Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#E4D4BF]">
              <a
                href={project.githubUrl}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2C221E] hover:bg-[#D96B27] text-[#FAF5EE] text-xs font-semibold transition-colors"
              >
                <GitHubMark className="w-3.5 h-3.5" />
                View GitHub Profile
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#5C7C54] hover:bg-[#496642] text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Project
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}