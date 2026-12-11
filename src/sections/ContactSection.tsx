import { Mail, MapPin, Code2, Terminal } from 'lucide-react';
import { GitHubMark, LinkedInMark } from '../components/UI/BrandMarks';
import type { ProfileData } from '../types/portfolio';

export function ContactSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="reader-contact"
      className="scroll-mt-20 rounded-3xl border border-[#DFCBB2] bg-[#FAF5EE]/95 p-6 sm:p-10 shadow-sm lg:p-12"
    >
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <Mail className="h-7 w-7 text-[#D96B27]" />
        <h2 className="text-3xl font-bold text-[#2C221E] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Contact
        </h2>
      </div>
      <p className="mx-auto max-w-3xl text-center text-base leading-7 text-[#4A3B32]">
        Interested in connecting? Reach me using the contact details below.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B85314]"
        >
          <Mail className="h-4 w-4" />
          {profile.email}
        </a>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DFCBB2] bg-[#EFE4D4] px-5 py-3 text-sm font-semibold text-[#5C493E]">
          <MapPin className="h-4 w-4 text-[#D96B27]" />
          {profile.location}
        </span>
      </div>
      <h3 className="mt-8 text-center text-lg font-bold text-[#2C221E]">Professional &amp; Coding Profiles</h3>
      <div className="mt-4 flex flex-wrap justify-center gap-3" aria-label="Profile links">
        {[
          { label: 'GitHub', href: profile.socials.github, icon: GitHubMark },
          { label: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedInMark },
          { label: 'CodeChef', href: profile.socials.codechef, icon: Code2 },
          { label: 'LeetCode', href: profile.socials.leetcode, icon: Terminal }
        ].map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.label}
              href={social.href}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFCBB2] bg-[#F5ECE0] px-4 py-3 text-sm font-semibold text-[#2C221E] transition-colors hover:border-[#D96B27] hover:bg-[#EFE4D4]"
            >
              <Icon className="h-4 w-4 text-[#D96B27]" />
              {social.label}
            </a>
          );
        })}
      </div>
    </section>
  );
}