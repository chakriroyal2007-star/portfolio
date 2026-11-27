import { Certification } from '../types';

export const certificationsData: Certification[] = [
  {
    id: 'oci-foundations',
    title: 'Oracle Cloud Infrastructure 2024 Certified Foundations Associate',
    issuer: 'Oracle',
    issueDate: '2024',
    credentialId: 'OCI-FA-2024-VERIFIED',
    credentialUrl: 'https://catalog-education.oracle.com/', // Editable placeholder
    badge: 'VERIFIED CREDENTIAL',
    accent: '#E50914',
    skillsCovered: ['OCI Architecture', 'Compute & Networking (VCN)', 'Object Storage', 'Identity & Security (IAM)']
  },
  {
    id: 'java-spring-cert',
    title: 'Java & Spring Boot Backend Engineering Specialization',
    issuer: 'Coursera / Industry Credential',
    issueDate: '2024',
    credentialId: 'JB-BE-98231',
    credentialUrl: 'https://coursera.org/verify/', // Editable placeholder
    badge: 'BACKEND SPECIALIZATION',
    accent: '#FF334B',
    skillsCovered: ['Spring Boot REST APIs', 'Spring Data JPA', 'PostgreSQL Concurrency', 'Microservices Basics']
  },
  {
    id: 'docker-devops-cert',
    title: 'Docker for Developers & Containerization Fundamentals',
    issuer: 'Industry Verified Certification',
    issueDate: '2024',
    credentialId: 'DKR-DEV-44109',
    credentialUrl: 'https://github.com/chakri-dev', // Editable placeholder
    badge: 'DEVOPS FOUNDATIONS',
    accent: '#38BDF8',
    skillsCovered: ['Dockerfile Optimization', 'Docker Compose', 'Multi-stage Builds', 'Networking & Volumes']
  },
  {
    id: 'applied-ai-cert',
    title: 'Applied AI & LLM Application Development with Python',
    issuer: 'DeepLearning.AI / Partner Credential',
    issueDate: '2025',
    credentialId: 'AI-LLM-55214',
    credentialUrl: 'https://deeplearning.ai/', // Editable placeholder
    badge: 'APPLIED AI',
    accent: '#D6FF6B',
    skillsCovered: ['Prompt Engineering', 'RAG Pipelines', 'Vector Databases', 'OpenAI Function Calling']
  }
];
