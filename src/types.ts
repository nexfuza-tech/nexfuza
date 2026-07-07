export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  category: 'core' | 'ai' | 'cloud' | 'enterprise';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  stats?: { label: string; value: string };
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  metrics: string[];
  technologies: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billing: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  readTime: string;
  tags: string[];
  image: string;
}

export interface CareerOpportunity {
  id: string;
  title: string;
  department: string;
  type: string; // Full-time, Contract
  location: string; // Remote
  experience: string;
  description: string;
  requirements: string[];
}

export interface ProjectInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  country: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  requiredFeatures: string[];
  aiRequirements?: string;
  preferredContact: string;
  date: string;
  time: string;
  aiAnalysis?: {
    architecturalBlueprint: string;
    suggestedTechStack: string[];
    complexityRating: string;
    estimatedHours: string;
    modularBreakdown: Array<{ phase: string; tasks: string[]; duration: string }>;
  };
}
