export type ProfileType = 'recruiter' | 'developer' | 'stalker' | 'adventurer';

export interface PersonaProfile {
  id: ProfileType;
  name: string;
  roleTitle: string;
  avatarUrl: string;
  avatarColor: string;
  accentColor: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroKicker?: string;
  summary: string;
  recommendedFocus: string[];
}

export interface SessionHistoryItem {
  projectId: string;
  timestamp: number;
  progressPercent: number;
}

export interface JourneyStory {
  id: string;
  title: string;
  phase: string;
  year: string;
  tag: string;
  headline: string;
  content: string;
  takeaway: string;
  accent: string;
}

export interface Project {
  id: string;
  numericId: number;
  title: string;
  subtitle: string;
  tagline?: string;
  caseStudyPath?: string;
  category: string;
  year: string;
  matchScore: string;
  ageRating: string;
  duration: string;
  status: 'Completed Student Project' | 'Interactive Prototype' | 'Academic Project' | 'In Development' | 'Prototype' | 'Production' | 'Featured Concept';
  isFeatured?: boolean;
  accentColor: string;
  image: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  architectureNotes: string;
  tradeoffs: string[];
  challenges: string[];
  stack: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  personaRelevance: {
    recruiter: string;
    developer: string;
    stalker?: string;
    adventurer?: string;
    explorer?: string;
    personal?: string;
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
  skills: {
    name: string;
    level: string;
    experience: string;
    highlight?: boolean;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: 'Hackathon' | 'Academic' | 'Certification' | 'Project Milestone';
  badge: string;
  description: string;
  impact: string;
  verified: boolean;
  accent: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl?: string;
  badge: string;
  accent: string;
  skillsCovered: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  scoreOrGpa?: string;
  highlights: string[];
  coursework: string[];
}

export interface FunFact {
  id: string;
  category: string;
  title: string;
  detail: string;
  icon?: string;
}
