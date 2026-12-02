export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Web Development' | 'Database & Systems';
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  githubLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  description: string;
  skills: {
    name: string;
    role: string;
  }[];
}

export interface CredentialItem {
  id: string;
  type: 'Certification' | 'Achievement';
  title: string;
  context: string;
  description: string;
}

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_developer_workspace_1796195691223.jpg',
  alt: 'Minimalist software developer workspace with laptop displaying code and analytical curves alongside a notebook',
};

export const PROFILE_DATA = {
  name: 'Vaishnavi Shrivastava',
  tagline: 'Aspiring Software Developer | AI & ML Student',
  welcomeMessage:
    'Welcome to my developer portfolio. I am building a strong foundation in programming, web development, and intelligent systems as I grow from foundational code into practical software engineering.',
  aboutSummary:
    'I am a second-year BTech Computer Science and Engineering (AI & ML) student at Reva University with a keen interest in programming, web development, and emerging technologies. I enjoy translating core computer science concepts into clean, structured applications—whether building responsive interfaces on the web or organizing data reliably with relational databases.',
  education: {
    institution: 'Reva University',
    degree: 'BTech Computer Science and Engineering (AI/ML)',
    year: 'Second Year',
    cgpa: '8.8',
  },
  contact: {
    emailPlaceholder: 'your.email@example.com',
    githubUrl: 'https://github.com/vshrivastava176-png',
    githubHandle: 'vshrivastava176-png',
    linkedinUrl: 'https://www.linkedin.com/in/vaishnavi-shrivastava-289258361',
    linkedinLabel: 'vaishnavi-shrivastava-289258361',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    index: '01',
    category: 'Programming Languages',
    description: 'Core procedural and object-oriented foundations for problem-solving and algorithmic logic.',
    skills: [
      { name: 'C', role: 'Structured programming & fundamentals' },
      { name: 'Python', role: 'Scripting, logic & AI/ML coursework' },
    ],
  },
  {
    id: 'web',
    index: '02',
    category: 'Web & Frontend',
    description: 'Building clean, responsive user interfaces and modular component-driven web applications.',
    skills: [
      { name: 'HTML', role: 'Semantic document structure' },
      { name: 'CSS', role: 'Responsive layouts & styling' },
      { name: 'React.js', role: 'Interactive UI components & state' },
    ],
  },
  {
    id: 'data-tools',
    index: '03',
    category: 'Database & Version Control',
    description: 'Managing relational records reliably and collaborating with disciplined source control workflows.',
    skills: [
      { name: 'MySQL', role: 'Relational schema & SQL queries' },
      { name: 'Git', role: 'Branching & commit history' },
      { name: 'GitHub', role: 'Repository hosting & collaboration' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'studyhub-website',
    index: '01',
    title: 'StudyHub Website',
    category: 'Web Development',
    shortDescription:
      'A centralized academic resource hub designed to help students organize course notes, subject references, and study materials in one accessible web interface.',
    fullDescription:
      'StudyHub Website streamlines how students locate and organize semester coursework. Built with clean web architecture and reusable UI components, it groups learning resources by subject so students spend less time searching across scattered folders and more time studying.',
    technologies: ['HTML', 'CSS', 'React.js'],
    highlights: [
      'Structured subject-wise navigation for quick access to notes and resources.',
      'Responsive layout tailored for both desktop study sessions and mobile review.',
      'Modular frontend components built for clean maintainability.',
    ],
    githubUrl: 'https://github.com/vshrivastava176-png',
    githubLabel: 'GitHub Repository (Placeholder)',
    imageUrl: '/src/assets/images/project_studyhub_web_1796195691616.jpg',
    imageAlt: 'StudyHub Website interface preview on a modern studio display',
  },
  {
    id: 'student-study-planner',
    index: '02',
    title: 'Student Study Planner',
    category: 'Web Development',
    shortDescription:
      'An interactive planning tool tailored for students to schedule weekly study blocks, track upcoming deadlines, and stay consistent with academic goals.',
    fullDescription:
      'Student Study Planner helps learners break down semester workloads into manageable daily priorities. Designed with a distraction-free calendar and task workflow, it brings clarity to assignment timelines, revision blocks, and exam preparation.',
    technologies: ['HTML', 'CSS', 'React.js', 'Git'],
    highlights: [
      'Clear weekly task prioritization and deadline tracking layout.',
      'Interactive completion state to monitor daily study progress.',
      'Version-controlled development workflow using Git and GitHub.',
    ],
    githubUrl: 'https://github.com/vshrivastava176-png',
    githubLabel: 'GitHub Repository (Placeholder)',
    imageUrl: '/src/assets/images/project_study_planner_1796195692449.jpg',
    imageAlt: 'Student Study Planner weekly calendar and task checklist preview on tablet',
  },
  {
    id: 'vaccination-management-system',
    index: '03',
    title: 'Vaccination Management System',
    category: 'Database & Systems',
    shortDescription:
      'A structured record management system for tracking patient vaccination schedules, dose histories, and appointment records with relational data integrity.',
    fullDescription:
      'The Vaccination Management System organizes immunization records, upcoming dose schedules, and patient lookup workflows into a dependable database-backed application. It demonstrates structured programming paired with normalized relational storage.',
    technologies: ['Python', 'MySQL', 'C'],
    highlights: [
      'Relational MySQL tables for storing patient details and immunization doses.',
      'Structured record lookup, entry, and schedule verification logic.',
      'Focused on accurate data handling and clean command/record workflows.',
    ],
    githubUrl: 'https://github.com/vshrivastava176-png',
    githubLabel: 'GitHub Repository (Placeholder)',
    imageUrl: '/src/assets/images/project_vaccination_system_1796195693799.jpg',
    imageAlt: 'Vaccination Management System appointment schedule and patient records interface',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'cert-python',
    type: 'Certification',
    title: 'Python Programming',
    context: 'Technical Certification',
    description:
      'Completed structured coursework and practical exercises covering Python syntax, data structures, functions, and problem-solving fundamentals.',
  },
  {
    id: 'ach-hackathon',
    type: 'Achievement',
    title: 'College Hackathon Participation',
    context: 'Team Engineering Event',
    description:
      'Participated in a college hackathon, collaborating under time constraints to ideate, build, and present a working technical solution.',
  },
];
