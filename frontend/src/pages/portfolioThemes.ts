import '@fontsource-variable/archivo/standard.css';
import '../styles/portfolio.css';
import { PortfolioColorful } from './PortfolioColorful';
import { PortfolioDark } from './PortfolioDark';
import { PortfolioGlass } from './PortfolioGlass';
import { PortfolioMinimal } from './PortfolioMinimal';
import { PortfolioProfessional } from './PortfolioProfessional';

export const PORTFOLIO_THEMES = [
  { id: 'minimal', name: 'Minimal', Theme: PortfolioMinimal },
  { id: 'dark', name: 'Sombre', Theme: PortfolioDark },
  { id: 'colorful', name: 'Coloré', Theme: PortfolioColorful },
  { id: 'professional', name: 'Classique', Theme: PortfolioProfessional },
  { id: 'glass', name: 'Verre', Theme: PortfolioGlass },
];
