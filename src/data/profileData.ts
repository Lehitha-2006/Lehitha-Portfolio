import type { ProfileData } from '../types/portfolio';

export const GITHUB_URL = 'https://github.com/Lehitha-2006';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/lehitha-addagarla-991634337/';
export const CODECHEF_URL = 'https://www.codechef.com/users/lehitha';
export const LEETCODE_URL = 'https://leetcode.com/u/lehitha/';
export const PROFILE_IMAGE_SRC = '/assets/lehitha-profile.jpeg';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export const LEHITHA_PROFILE: ProfileData = {
  id: 'lehitha',
  badgeLabel: 'Verified Resume Portfolio',
  name: 'Addagarla Lehitha',
  shortName: 'Lehitha',
  role: 'Computer Science Undergraduate | Software Development, Data Engineering & Machine Learning',
  tagline:
    'Computer Science undergraduate interested in Software Development, Data Engineering, and Machine Learning. Eager to apply programming, problem-solving, and teamwork skills to develop practical software solutions while continuously learning new technologies.',
  email: 'addagarlalehitha@gmail.com',
  location: 'Andhra Pradesh, India',
  socials: {
    github: GITHUB_URL,
    linkedin: LINKEDIN_URL,
    codechef: CODECHEF_URL,
    leetcode: LEETCODE_URL
  },
  about: {
    headline: 'Crafting Practical Software Through Logic, Data & Visual Creativity',
    paragraphs: [
      'I am a B.Tech Computer Science and Engineering undergraduate at Aditya University (2024–2028) with strong foundations in C, C++, Python, Java, Data Structures & Algorithms, and Database Management.',
      'My interests span Software Development, Data Engineering, and Machine Learning—combining analytical problem solving (400+ problems solved on CodeChef) with hands-on experience in full-stack web applications and NLP/ML assistants.',
      'Beyond code, I bring strong visual observation, drawing, and team coordination skills into everything I build—striving to make technical solutions intuitive, reliable, and thoughtfully designed.'
    ],
    quickFacts: [
      { label: 'Degree', value: 'B.Tech in CSE (2024–2028)' },
      { label: 'Institution', value: 'Aditya University' },
      { label: 'Current CGPA', value: '8.22 / 10' },
      { label: 'Focus Areas', value: 'Software Dev, Data Eng & ML' }
    ],
    strengths: [
      'Drawing & Creativity',
      'Keen Observation',
      'Communication',
      'Teamwork',
      'Team Coordination & Task Management',
      'Adaptability & Willingness to Learn'
    ]
  },
  projects: [
    {
      id: 'smart-service-finder',
      title: 'Smart Service Finder',
      context: 'Technical Hub',
      accent: '#D96B27',
      summary:
        'A full-stack geospatial service-discovery platform enabling users to locate and filter nearby services on an interactive map.',
      tech: ['React', 'Node.js', 'MongoDB', 'Leaflet'],
      highlights: [
        'Developed a service-discovery platform that helps users find relevant services using an interactive Leaflet map.',
        'Worked with backend APIs, database integration, and user authentication to support application functionality.',
        'Built responsive map-based discovery workflows for seamless service exploration.'
      ],
      githubUrl: GITHUB_URL,
      liveUrl: null,
      visualType: 'map'
    },
    {
      id: 'smart-plant-care',
      title: 'Smart Plant Care Assistant',
      context: 'Machine Learning Project',
      accent: '#5C7C54',
      summary:
        'A plant-care assistant applying machine learning concepts to support plant-health monitoring and care recommendations.',
      tech: ['Machine Learning', 'Python'],
      highlights: [
        'Worked on a plant-care assistant that applies machine learning concepts to support plant-health monitoring and care recommendations.',
        'Structured clean Python data processing and inference workflows for actionable care guidance.',
        'Focused on practical usability for everyday plant health tracking.'
      ],
      githubUrl: GITHUB_URL,
      liveUrl: null,
      visualType: 'plant'
    },
    {
      id: 'medicine-info-assistant',
      title: 'Medicine Info Assistant',
      context: 'Natural Language Processing',
      accent: '#A66E38',
      summary:
        'An NLP-based assistant designed to help users access medicine-related information through user-friendly queries.',
      tech: ['Natural Language Processing', 'Python'],
      highlights: [
        'Worked on an NLP-based assistant designed to help users access medicine-related information through user-friendly queries.',
        'Processed user query intents into clear, structured medicine reference responses.',
        'Designed around clarity and accessible interaction.'
      ],
      githubUrl: GITHUB_URL,
      liveUrl: null,
      visualType: 'nlp'
    }
  ],
  skills: [
    {
      category: 'Programming Languages',
      icon: 'code',
      color: '#D96B27',
      items: ['C', 'C++', 'Python', 'Java']
    },
    {
      category: 'Web Technologies',
      icon: 'layers',
      color: '#5C7C54',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js']
    },
    {
      category: 'Databases',
      icon: 'database',
      color: '#9C6644',
      items: ['SQL', 'MongoDB']
    },
    {
      category: 'Developer Tools',
      icon: 'wrench',
      color: '#7F5539',
      items: ['Git', 'GitHub', 'VS Code', 'Google Colab']
    },
    {
      category: 'Core Competencies',
      icon: 'cpu',
      color: '#B08968',
      items: ['Data Structures & Algorithms (DSA)', 'Problem Solving', 'Software Testing & QA']
    },
    {
      category: 'Strengths & Creative Skills',
      icon: 'palette',
      color: '#6B705C',
      items: [
        'Drawing & Creativity',
        'Keen Observation',
        'Communication',
        'Teamwork',
        'Team Coordination & Task Management',
        'Adaptability & Willingness to Learn'
      ]
    }
  ],
  achievements: {
    counters: [
      {
        value: 400,
        suffix: '+',
        label: 'CodeChef Problems Solved',
        detail: 'Through regular competitive coding practice'
      },
      {
        value: 2,
        prefix: 'Round ',
        suffix: '',
        label: 'Adobe Hackathon',
        detail: 'Participated and advanced to Round 2'
      },
      {
        value: 4,
        suffix: '',
        label: 'Verified Certifications',
        detail: 'Cisco, Oracle, Microsoft & VEDA'
      }
    ],
    highlights: [
      'Participated in the Adobe Hackathon and advanced to Round 2.',
      'Solved 400+ problems on CodeChef through regular coding practice.',
      'Collaborated with team members on technical projects and hackathon activities.'
    ],
    certifications: [
      {
        title: 'C++ Programming',
        issuer: 'Cisco',
        tag: 'Programming'
      },
      {
        title: 'Database Foundations',
        issuer: 'Oracle',
        tag: 'Databases'
      },
      {
        title: 'Excel and Power BI',
        issuer: 'Microsoft',
        tag: 'Data Analytics'
      },
      {
        title: 'Techno Chase and SQL Nexus',
        issuer: 'VEDA',
        tag: 'Technical Event & SQL'
      }
    ]
  },
  timeline: [
    {
      type: 'experience',
      period: 'Internship Experience',
      title: 'Testing Intern',
      organization: 'Software Quality Assurance',
      score: 'Verified Experience',
      details: [
        'Gained practical exposure to software testing and quality assurance practices.',
        'Worked on identifying issues, checking application behaviour, and collaborating with team members.'
      ]
    },
    {
      type: 'education',
      period: '2024 – 2028',
      title: 'B.Tech in Computer Science and Engineering',
      organization: 'Aditya University',
      score: 'CGPA: 8.22',
      details: [
        'Undergraduate coursework in Data Structures & Algorithms, Database Management Systems, Software Engineering, and Machine Learning.'
      ]
    },
    {
      type: 'education',
      period: '2022 – 2024',
      title: 'Intermediate (MPC)',
      organization: 'Sri Chaitanya Junior College',
      score: 'Percentage: 94%',
      details: ['Mathematics, Physics, and Chemistry focus with strong analytical foundation.']
    },
    {
      type: 'education',
      period: '2022',
      title: 'Secondary School Certificate (SSC)',
      organization: 'Sri Chaitanya School',
      score: 'Percentage: 92.83%',
      details: ['Completed secondary schooling with distinction.']
    }
  ]
};