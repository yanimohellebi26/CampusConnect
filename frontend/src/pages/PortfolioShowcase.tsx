import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { PortfolioMinimal } from './PortfolioMinimal';
import { PortfolioDark } from './PortfolioDark';
import { PortfolioColorful } from './PortfolioColorful';
import { PortfolioProfessional } from './PortfolioProfessional';
import { PortfolioGlass } from './PortfolioGlass';

export function PortfolioShowcase({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [selectedTheme, setSelectedTheme] = useState<'minimal' | 'dark' | 'colorful' | 'professional' | 'glass'>('minimal');

  const themes = [
    { 
      id: 'minimal' as const, 
      name: 'Minimal', 
      description: 'Épuré, blanc/noir, one-page',
      preview: '🤍'
    },
    { 
      id: 'dark' as const, 
      name: 'Dark Mode', 
      description: 'Fond sombre, accents cyan/magenta',
      preview: '🌙'
    },
    { 
      id: 'colorful' as const, 
      name: 'Colorful', 
      description: 'Gradients vibrants, animations',
      preview: '🌈'
    },
    { 
      id: 'professional' as const, 
      name: 'Professional', 
      description: 'Style LinkedIn, bleu corporate',
      preview: '💼'
    },
    { 
      id: 'glass' as const, 
      name: 'Glassmorphism', 
      description: 'Effets verre, transparence',
      preview: '✨'
    }
  ];

  const renderPortfolio = () => {
    switch (selectedTheme) {
      case 'minimal':
        return <PortfolioMinimal />;
      case 'dark':
        return <PortfolioDark />;
      case 'colorful':
        return <PortfolioColorful />;
      case 'professional':
        return <PortfolioProfessional />;
      case 'glass':
        return <PortfolioGlass />;
      default:
        return <PortfolioMinimal />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Theme Selector - Fixed at top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-xl font-bold">Portfolio Auto-généré - Campus Connect</h1>
              <p className="text-sm text-muted-foreground">Choisissez un thème pour votre portfolio</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className={`text-left p-4 rounded-lg border-2 transition-all ${
                  selectedTheme === theme.id
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border hover:border-primary/50 hover:bg-muted'
                }`}
              >
                <div className="text-2xl mb-2">{theme.preview}</div>
                <div className="font-semibold mb-1">{theme.name}</div>
                <div className="text-xs text-muted-foreground line-clamp-2">{theme.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Preview */}
      <div className="pt-40">
        {renderPortfolio()}
      </div>
    </div>
  );
}
