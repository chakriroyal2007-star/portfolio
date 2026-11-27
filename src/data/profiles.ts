import { PersonaProfile } from '../types';

export const visitorProfiles: Record<string, PersonaProfile> = {
  recruiter: {
    id: 'recruiter',
    name: 'Recruiter',
    roleTitle: 'Internship & Campus Talent Recruiter',
    avatarUrl: '/assets/avatars/recruiter.jpg',
    avatarColor: '#00E5FF', // Cyan
    accentColor: '#E50914',
    tagline: 'High-signal evaluation of foundational skills, student projects, academic standing, and growth potential.',
    heroHeadline: 'Second-year CS student eager to contribute, learn, and grow as a software engineering intern.',
    heroSubheadline:
      'Second-year B.Tech CSE student at Amrita Vishwa Vidyapeetham, Bengaluru. Demonstrating solid fundamentals in Java, Python, SQL, web development, and self-driven project learning.',
    summary:
      'Curated specifically for internship recruiters: verified education at Amrita Bengaluru, student project code, certifications, core coursework, and internship availability.',
    recommendedFocus: [
      'Download Verified Resume (PDF)',
      'Education: 2nd Year CSE @ Amrita Bengaluru',
      'Smart India Hackathon 2026 Internal Qualifier',
      'Student Projects: Intervo AI, Cyber Trace, Smart Classroom',
      'Open for Software Engineering Internships'
    ]
  },
  developer: {
    id: 'developer',
    name: 'Developer',
    roleTitle: 'Peer Developer & Code Explorer',
    avatarUrl: '/assets/avatars/developer.jpg',
    avatarColor: '#94A3B8', // Slate / Gray
    accentColor: '#E50914',
    tagline: 'Explore my student engineering builds, code structure, repositories, and technical learnings.',
    heroHeadline: 'Under the hood: code structure, APIs, and hands-on learning projects.',
    heroSubheadline:
      'A transparent look at how I design, debug, and build personal software experiments using Java, Spring Boot, Python, and React.',
    summary:
      'Technical breakdown for fellow developers: source code repositories, API implementations, database practice, and student architectural choices.',
    recommendedFocus: [
      'GitHub Repositories & Student Code',
      'FastAPI & Spring Boot Experiments',
      'Relational Schema Design & SQL Practice',
      'Interactive Canvas Graph Visualizer (Cyber Trace)',
      'Learning Docker & Development Workflows'
    ]
  },
  stalker: {
    id: 'stalker',
    name: 'Stalker',
    roleTitle: 'Curious Visitor & Detective',
    avatarUrl: '/assets/avatars/stalker.jpg',
    avatarColor: '#E50914', // Red
    accentColor: '#E50914',
    tagline: 'You caught me! Peek behind the scenes into student dev life, coding habits, and setup quirks.',
    heroHeadline: 'Behind the scenes: the unfiltered student developer dossier.',
    heroSubheadline:
      'No corporate filters. Real late-night coding habits, hackathon sprint memories, favorite IDE configurations, and what fuels the builds.',
    summary:
      'A playful, tasteful easter-egg experience featuring genuine student fun facts, coding quirks, setup gear, and origin stories.',
    recommendedFocus: [
      'Dark Mode Obsession: Tokyo Night & VS Code',
      'Fueled By: Cold brew coffee & late-night focus',
      'SIH 2026 Internal Qualifier: Sprinting to the deadline',
      'Terminal Workflow: Zsh + Starship prompt',
      'Student Journey: Learning something new every week'
    ]
  },
  adventurer: {
    id: 'adventurer',
    name: 'Adventurer',
    roleTitle: 'Creative Explorer & Technology Enthusiast',
    avatarUrl: '/assets/avatars/adventurer.jpg',
    avatarColor: '#F59E0B', // Golden Yellow
    accentColor: '#E50914',
    tagline: 'Student experiments, creative coding, and curiosity-driven exploration.',
    heroHeadline: 'Exploring ideas. Learning and building what excites me.',
    heroSubheadline:
      'Turning classroom theory into practical experiments across AI tools, graph visualizers, and web systems.',
    summary:
      'An exploratory experience spotlighting student experiments, creative user interfaces, and ambitious learning builds.',
    recommendedFocus: [
      'CYBER TRACE: Multi-hop transaction forensics experiment',
      'INTERVO AI: Interactive resume & mock interview prototype',
      'SMART CLASSROOM: Full-stack educational automation project',
      'Curiosity-driven Learning & Technology Exploration'
    ]
  }
};
