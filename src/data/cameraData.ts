import type { CameraView, StationHotspot } from '../types/portfolio';

export const CAMERA_VIEWS: Record<string, CameraView> = {
  hero: {
    position: [8.8, 7.6, 8.8],
    target: [0, 1.4, 0],
    label: 'Overview'
  },
  workshop: {
    position: [7.2, 6.2, 7.2],
    target: [0, 1.5, 0],
    label: 'Full Workshop'
  },
  about: {
    position: [2.8, 3.6, 4.9],
    target: [-0.9, 1.35, 1.0],
    label: 'Creative Desk & Easel'
  },
  projects: {
    position: [4.6, 3.8, 2.2],
    target: [1.55, 1.55, -0.45],
    label: 'Computer Workstation'
  },
  skills: {
    position: [3.4, 5.2, 3.6],
    target: [-0.6, 3.3, -1.7],
    label: 'Corner Bookshelf'
  },
  achievements: {
    position: [4.2, 4.3, 4.4],
    target: [1.85, 2.5, -1.85],
    label: 'Trophy & Cert Shelf'
  },
  education: {
    position: [2.6, 4.4, 4.8],
    target: [-2.05, 2.45, 0.45],
    label: 'Workshop Gallery Wall'
  },
  contact: {
    position: [5.0, 3.2, 4.6],
    target: [2.05, 1.15, 1.45],
    label: 'Contact Corner'
  }
};

export const STATION_HOTSPOTS: StationHotspot[] = [
  {
    id: 'about',
    title: 'Creative Desk & Easel',
    subtitle: 'About Me & Strengths',
    anchor: [-0.85, 2.0, 0.95]
  },
  {
    id: 'projects',
    title: 'Computer Workstation',
    subtitle: 'Explore Featured Projects',
    anchor: [1.55, 2.0, -0.55]
  },
  {
    id: 'skills',
    title: 'Technical Bookshelf',
    subtitle: 'Skills & Tech Stack',
    anchor: [-1.45, 3.8, -1.45]
  },
  {
    id: 'achievements',
    title: 'Trophy & Cert Shelf',
    subtitle: 'Hackathons, CodeChef & Certs',
    anchor: [1.85, 2.6, -2.35]
  },
  {
    id: 'education',
    title: 'Workshop Gallery Wall',
    subtitle: 'Education & Internship Timeline',
    anchor: [-2.45, 3.0, 1.35]
  },
  {
    id: 'contact',
    title: 'Contact Corner',
    subtitle: 'Send a Message & Connect',
    anchor: [2.15, 1.5, 1.45]
  }
];