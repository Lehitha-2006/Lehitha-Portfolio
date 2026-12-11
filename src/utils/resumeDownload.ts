import type { ProfileData } from '../types/portfolio';

export function downloadResumeFile(profile: ProfileData) {
  const lines = [
    `${profile.name.toUpperCase()}`,
    `${profile.role}`,
    `Email: ${profile.email} | Location: ${profile.location}`,
    `LinkedIn: ${profile.socials.linkedin} | GitHub: ${profile.socials.github}`,
    '',
    'CAREER OBJECTIVE',
    profile.tagline,
    '',
    'EDUCATION & EXPERIENCE',
    ...profile.timeline.map(
      (item) => `- ${item.title} | ${item.organization} (${item.period}) — ${item.score}`
    ),
    '',
    'PROJECTS',
    ...profile.projects.flatMap((p) => [
      `* ${p.title} [${p.tech.join(', ')}]`,
      ...p.highlights.map((h) => `  - ${h}`)
    ]),
    '',
    'TECHNICAL SKILLS',
    ...profile.skills.map((s) => `- ${s.category}: ${s.items.join(', ')}`),
    '',
    'ACHIEVEMENTS & CERTIFICATIONS',
    ...profile.achievements.highlights.map((a) => `- ${a}`),
    ...profile.achievements.certifications.map((c) => `- ${c.issuer}: ${c.title}`)
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, '_')}_Resume.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}