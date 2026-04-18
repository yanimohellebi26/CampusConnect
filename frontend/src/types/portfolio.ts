export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    bio: string;
    email: string;
    phone?: string;
    location?: string;
    github: string;
    linkedin: string;
    website: string;
  };
  skills: string[];
  projects: Array<{
    id?: string;
    title: string;
    description: string;
    image?: string;
    link?: string;
    technologies?: string[];
  }>;
  experiences?: Array<{
    id?: string;
    title?: string;
    role?: string;
    company: string;
    period: string;
    description: string;
  }>;
  education?: Array<{
    degree: string;
    school?: string;
    institution?: string;
    period: string;
    description?: string;
  }>;
}
