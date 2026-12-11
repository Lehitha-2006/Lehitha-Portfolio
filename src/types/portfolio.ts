export type CameraView = {
  position: [number, number, number];
  target: [number, number, number];
  label: string;
};

export type CameraGoal = CameraView & { _ts?: number };

export interface StationHotspot {
  id: string;
  title: string;
  subtitle: string;
  anchor: [number, number, number];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  accent: string;
  summary: string;
  tech: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string | null;
  visualType: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  color: string;
  items: string[];
}

export interface TimelineItem {
  type: 'experience' | 'education';
  period: string;
  title: string;
  organization: string;
  score: string;
  details: string[];
}

export interface ProfileData {
  id: string;
  badgeLabel: string;
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  socials: {
    github: string;
    linkedin: string;
    codechef: string;
    leetcode: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    quickFacts: { label: string; value: string }[];
    strengths: string[];
  };
  projects: ProjectItem[];
  skills: SkillGroup[];
  achievements: {
    counters: {
      value: number;
      prefix?: string;
      suffix?: string;
      label: string;
      detail: string;
    }[];
    highlights: string[];
    certifications: {
      title: string;
      issuer: string;
      tag: string;
    }[];
  };
  timeline: TimelineItem[];
}