export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category?: string;
  image?: string;
  link?: string;
}

export interface PortfolioExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  location?: string;
  achievements?: string[];
}

export interface PortfolioEducation {
  degree: string;
  school: string;
  period: string;
  description?: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    bio: string;
    email: string;
    avatar?: string;
    phone?: string;
    location?: string;
    github: string;
    linkedin: string;
    website: string;
  };
  skills: string[];
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  education: PortfolioEducation[];
}

/** Props communes aux thèmes ; sans `data`, ils affichent le profil de démonstration. */
export interface PortfolioThemeProps {
  data?: PortfolioData;
}
