import { SkillCategory } from '../types';

export const skillsCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages for backend logic and systems',
    icon: 'Code2',
    accent: '#E50914', // Crimson accent
    skills: [
      { name: 'Java', level: 'Core', experience: 'OOP, Collections, Concurrency, JVM internals', highlight: true },
      { name: 'Python', level: 'Core', experience: 'FastAPI, scripting, data pipelines, AI integrations', highlight: true },
      { name: 'JavaScript', level: 'Proficient', experience: 'ES6+, Asynchronous I/O, Node runtime, DOM APIs', highlight: true },
      { name: 'TypeScript', level: 'Proficient', experience: 'Strong typing, interfaces, generic types, strict mode' },
      { name: 'SQL', level: 'Proficient', experience: 'Relational queries, joins, indexes, schema migrations' },
    ]
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'Server-side architectures, robust frameworks, and microservices',
    icon: 'Server',
    accent: '#FF334B',
    skills: [
      { name: 'Spring Boot', level: 'Core', experience: 'REST controllers, Spring Data JPA, dependency injection', highlight: true },
      { name: 'Node.js', level: 'Proficient', experience: 'Event loop, non-blocking I/O, npm ecosystems', highlight: true },
      { name: 'Express.js', level: 'Proficient', experience: 'Middleware pipelines, routing, authentication', highlight: true },
      { name: 'REST APIs', level: 'Core', experience: 'Idempotency, contract design, HTTP semantics, OpenAPI', highlight: true },
      { name: 'FastAPI', level: 'Proficient', experience: 'Async endpoints, Pydantic data validation, Python backends' },
    ]
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Relational and NoSQL persistence layers',
    icon: 'Database',
    accent: '#FF735E',
    skills: [
      { name: 'MySQL', level: 'Proficient', experience: 'Relational modeling, indexing, foreign key constraints', highlight: true },
      { name: 'PostgreSQL', level: 'Proficient', experience: 'ACID guarantees, row-level locking, complex queries', highlight: true },
      { name: 'MongoDB', level: 'Working Knowledge', experience: 'Document storage, aggregation framework, collections', highlight: true },
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Modern, responsive, and performant user interfaces',
    icon: 'Layout',
    accent: '#BDA3FF',
    skills: [
      { name: 'React', level: 'Advanced', experience: 'Hooks, component architecture, state management, virtualization', highlight: true },
      { name: 'HTML5', level: 'Expert', experience: 'Semantic structure, accessibility (a11y), modern forms', highlight: true },
      { name: 'CSS3', level: 'Expert', experience: 'Flexbox, CSS Grid, custom properties, animations', highlight: true },
      { name: 'Tailwind CSS', level: 'Advanced', experience: 'Utility-first styling, responsive layouts, design tokens', highlight: true },
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure, deployment workflows, and container orchestration',
    icon: 'Cloud',
    accent: '#38BDF8',
    skills: [
      { name: 'Oracle Cloud Infrastructure', level: 'Proficient', experience: 'Compute instances, VCN networking, Object Storage, OCI IAM', highlight: true },
      { name: 'Docker', level: 'Proficient', experience: 'Containerization, Dockerfile optimization, multi-container compose', highlight: true },
      { name: 'Git', level: 'Advanced', experience: 'Branch management, Gitflow, interactive rebase, pull requests', highlight: true },
      { name: 'CI/CD', level: 'Working Knowledge', experience: 'Automated test pipelines, GitHub Actions workflows, build automation', highlight: true },
    ]
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Pragmatic, applied AI technologies and LLM integrations',
    icon: 'Sparkles',
    accent: '#D6FF6B',
    skills: [
      { name: 'LLM Prompt Engineering', level: 'Proficient', experience: 'Structured JSON outputs, few-shot conditioning, chain-of-thought', highlight: true },
      { name: 'RAG Systems', level: 'Working Knowledge', experience: 'Retrieval augmented generation, context grounding, citation verification', highlight: true },
      { name: 'OpenAI API', level: 'Proficient', experience: 'Function calling, streaming completions, audio speech-to-text endpoints', highlight: true },
      { name: 'Vector Search & Embeddings', level: 'Working Knowledge', experience: 'Cosine similarity, semantic matching, text embeddings for resume scoring' },
    ]
  }
];
