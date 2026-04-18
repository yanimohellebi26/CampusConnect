import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(darkMode || false);

  const handleToggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
    if (onToggleDarkMode) {
      onToggleDarkMode();
    }
  };

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-card/80 backdrop-blur-sm border-b border-border z-40">
      <div className="h-full px-6 flex items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Rechercher des projets, étudiants, ressources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background border-0"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={handleToggleDarkMode}
            className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Notifications */}
          <button className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-muted transition-colors relative">
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full p-0 flex items-center justify-center bg-destructive text-[10px]">
              3
            </Badge>
          </button>

          {/* Profile Avatar */}
          <div 
            className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-secondary cursor-pointer flex items-center justify-center text-white text-sm font-semibold"
            onClick={() => navigate('/profile')}
          >
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
        </div>
      </div>
    </header>
  );
}
