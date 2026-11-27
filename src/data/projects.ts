import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'intervo-ai',
    numericId: 1,
    title: 'INTERVO AI',
    subtitle: 'AI-Powered Technical Interview & Resume Evaluation Prototype',
    category: 'STUDENT PROJECT · APPLIED AI',
    year: '2025 - 2026',
    matchScore: '99% Match',
    ageRating: 'STUDENT PROTOTYPE',
    duration: 'Interactive Web Prototype',
    status: 'Interactive Prototype',
    isFeatured: true,
    accentColor: '#E50914', // Cinematic crimson
    image: '/assets/art/intervo.jpg',
    description: 'An AI-assisted student project exploring technical mock interviews, dynamic questioning, and ATS resume parsing to help peers prepare for engineering loops.',
    longDescription: 'Developed as a student project to explore how modern generative AI and vector embeddings can assist students in preparing for technical software engineering rounds. By experimenting with OpenAI endpoints and semantic resume parsing, the system generates relevant questions and provides actionable practice feedback.',
    problem: 'College students often struggle to evaluate how well their resumes match job descriptions or how to clearly articulate their architectural thought processes during technical interviews.',
    solution: 'Engineered an interactive student web prototype where an AI interviewer queries the user, parses spoken/written answers, tests foundational concepts, and provides a structured learning evaluation.',
    architectureNotes: 'React and TypeScript frontend coupled with FastAPI Python backend services. Explores streaming API endpoints and cosine similarity algorithms for semantic resume analysis.',
    tradeoffs: [
      'Client-side audio synthesis prioritized over heavy server audio pipelines for simplicity and faster iteration during student testing.',
      'Enforced structured Pydantic schemas to ensure clean, deterministic feedback from LLM completions.'
    ],
    challenges: [
      'Learning to manage asynchronous state between candidate input and dynamic LLM responses.',
      'Refining prompt engineering to provide constructive educational feedback rather than generic advice.'
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'OpenAI API', 'Tailwind CSS', 'Web Audio API'],
    features: [
      'Interactive simulated technical & behavioral interview practice',
      'Student resume evaluation with keyword & ATS alignment pointers',
      'Targeted questioning based on candidate focus (Frontend, Backend)',
      'Constructive feedback report designed to aid self-study'
    ],
    demoUrl: 'https://intervo-ai-preview.vercel.app', // Editable placeholder
    githubUrl: 'https://github.com/chakri-dev/intervo-ai', // Editable placeholder
    personaRelevance: {
      recruiter: 'Demonstrates modern AI API integrations, frontend state management, and proactive full-stack student initiative.',
      developer: 'Inspect the OpenAI function-calling pipeline, Pydantic response parsing, and React state orchestration.',
      personal: 'Born from personal experience preparing for software engineering technical loops as a student.',
      explorer: 'An ambitious student exploration of interactive vocational preparation and automated feedback.'
    }
  },
  {
    id: 'cyber-trace',
    numericId: 2,
    title: 'CYBER TRACE',
    subtitle: 'Cybersecurity Investigation & Blockchain Flow Analysis Experiment',
    category: 'STUDENT PROJECT · GRAPH FORENSICS',
    year: '2025 - 2026',
    matchScore: '98% Match',
    ageRating: 'TECHNICAL EXPERIMENT',
    duration: 'Forensic Graph Visualizer',
    status: 'Interactive Prototype',
    isFeatured: true,
    accentColor: '#FF334B',
    image: '/assets/art/cybertrace.jpg',
    description: 'A cybersecurity forensic investigation tool for mapping multi-hop cryptocurrency flows, detecting anomalous wallet clusters, and structuring evidentiary reports.',
    longDescription: 'Created as a deep technical experiment in graph data structures and Canvas rendering. Explores how public blockchain ledger data can be modeled as multi-hop graphs to uncover flow paths and cluster related wallet addresses visually.',
    problem: 'Auditing decentralized ledger transactions across multi-hop hops is difficult to visualize with standard tabular explorers.',
    solution: 'Designed an interactive node-link graph visualization dashboard with high-performance Canvas rendering, automated risk scoring for multi-hop routes, and one-click forensic case compilation.',
    architectureNotes: 'High-performance React Canvas engine for smooth graph rendering with 500+ nodes. Backend powered by FastAPI and Python graph traversal algorithms calculating shortest multi-hop paths.',
    tradeoffs: [
      'HTML Canvas rendering selected over heavy SVG DOM nodes to ensure fluid panning and zooming across complex clusters.',
      'In-memory adjacency graph representations utilized for rapid testing and sub-second pathfinding.'
    ],
    challenges: [
      'Implementing recursive graph traversal algorithms efficiently in Python.',
      'Designing an intuitive Canvas layout that prevents overlapping nodes on smaller displays.'
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'Graph Algorithms', 'Docker', 'Tailwind CSS'],
    features: [
      'Interactive multi-hop wallet transaction graph explorer',
      'Automated anomalous velocity and clustering flags',
      'Investigation case notes with timeline bookmarks',
      'Exportable forensic case summaries for security audits'
    ],
    demoUrl: 'https://crypto-trace-omega.vercel.app/', // Live working demo
    githubUrl: 'https://github.com/chakri-dev/cyber-trace', // Editable placeholder
    personaRelevance: {
      recruiter: 'Shows strong interest in data structures, graph algorithms, Canvas rendering, and analytical tooling.',
      developer: 'Check out the recursive graph traversal, Canvas rendering pipeline, and FastAPI endpoints.',
      personal: 'Driven by curiosity around blockchain transparency and decentralized transaction analysis.',
      explorer: 'An immersive visual workspace for deep forensic data exploration.'
    }
  },
  {
    id: 'smart-classroom',
    numericId: 3,
    title: 'SMART CLASSROOM MANAGEMENT SYSTEM',
    subtitle: 'Full-Stack Academic Operations & Classroom Automation Portal',
    category: 'STUDENT PROJECT · FULL-STACK',
    year: '2024 - 2025',
    matchScore: '96% Match',
    ageRating: 'SIH 2026 INTERNAL QUALIFIER',
    duration: 'Academic Full-Stack Project',
    status: 'Completed Student Project',
    isFeatured: true,
    accentColor: '#38BDF8',
    image: '/assets/art/campusos.jpg',
    description: 'A full-stack classroom management system built as an academic project to streamline attendance logging, automated assignment workflows, grading pipelines, and role-based permissions.',
    longDescription: 'Developed as part of the Smart India Hackathon 2026 internal selection process at college. Built to explore replacing disparate spreadsheets with a modern, real-time classroom operations hub supporting distinct role views for instructors, teaching assistants, and students with robust authorization boundaries.',
    problem: 'Academic environments often struggle with fragmented record-keeping for attendance, assignment deadlines, and grade dissemination across courses.',
    solution: 'Engineered a unified web application backed by Spring Boot REST services, featuring attendance verification, digital submission queues, automated grading rubrics, and notification feeds.',
    architectureNotes: 'Spring Boot REST backend with MySQL relational database and JPA/Hibernate ORM. Secured using JWT token-based authentication and role-based access control (RBAC). Modern React frontend with Tailwind CSS.',
    tradeoffs: [
      'Strict relational schema in MySQL to guarantee data integrity across enrollments, submissions, and course grades.',
      'Server-side pagination and indexing implemented on submission records to prevent slow table loads with large cohorts.'
    ],
    challenges: [
      'Enforcing strict RBAC policies so students only access their own submissions while instructors see aggregate grading analytics.',
      'Designing an intuitive attendance marking interface capable of handling 80+ students in seconds.'
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'React', 'REST APIs', 'JWT', 'Docker', 'Tailwind CSS'],
    features: [
      'Role-based access control (Admin, Instructor, Student)',
      'Real-time student attendance tracking and exportable reports',
      'Assignment lifecycle management (Creation, Deadline locks, Grading)',
      'Automated email notifications and announcements broadcast'
    ],
    demoUrl: 'https://smart-classroom-demo.vercel.app', // Editable placeholder
    githubUrl: 'https://github.com/chakri-dev/smart-classroom-management', // Editable placeholder
    personaRelevance: {
      recruiter: 'Validates foundational backend craftsmanship in Java and Spring Boot, database schema design, and end-to-end full stack competence.',
      developer: 'Explore the Spring Boot entity modeling, JWT security filters, and REST API conventions.',
      personal: 'Developed to directly solve operational friction observed daily in academic environments.',
      explorer: 'A clean, well-structured academic web application focusing on efficiency and usability.'
    }
  }
];
