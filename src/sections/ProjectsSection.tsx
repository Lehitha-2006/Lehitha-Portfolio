import { FolderKanban, CheckCircle2, ExternalLink } from 'lucide-react';
import { GitHubMark } from '../components/UI/BrandMarks';
import type { ProfileData } from '../types/portfolio';

export function ProjectsSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="reader-projects"
      className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
    >
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <FolderKanban className="h-7 w-7 text-[#D96B27]" />
        <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Projects
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {profile.projects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl border border-[#DFCBB2] bg-[#F5ECE0] p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <h3 className="text-xl font-bold text-[#2C221E]">{project.title}</h3>
              <span className="rounded-full border border-[#DFCBB2] bg-[#FAF5EE] px-3 py-1 text-xs font-semibold text-[#8B5A2B]">
                {project.context}
              </span>
            </div>
            <p className="mt-4 text-center text-base leading-7 text-[#4A3B32]">{project.summary}</p>
            <p className="mt-5 text-center text-sm font-bold uppercase tracking-wide text-[#8B5A2B]">Technologies used</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-[#E3D3BE] bg-[#FAF5EE] px-3 py-1.5 text-sm font-semibold text-[#5C493E]"
                >
                  {technology}
                </span>
              ))}
            </div>
            <p className="mt-5 text-center text-sm font-bold uppercase tracking-wide text-[#8B5A2B]">Key features &amp; contributions</p>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm leading-6 text-[#4A3B32]">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5C7C54]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[#8B5A2B] hover:text-[#D96B27]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Live Project
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-4 ml-4 text-sm font-semibold text-[#8B5A2B] hover:text-[#D96B27]"
              >
                <GitHubMark className="w-3.5 h-3.5" />
                View GitHub profile
              </a>
            )}
            {project.id === 'smart-service-finder' && !project.liveUrl && (
              <p className="text-sm text-[#6C584C] mt-3">
                The resume lists a live website for this project, but its URL is not available in the provided materials.
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}