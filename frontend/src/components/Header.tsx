import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Moon, Sun } from 'lucide-react';
import { Input } from './ui/input';
import { useAuth } from '../hooks/useAuth';

export function Header() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const handleToggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-card/80 backdrop-blur-sm border-b border-border z-40">
      <div className="h-full px-6 flex items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <form
            role="search"
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/projects?q=${encodeURIComponent(searchQuery.trim())}`);
              setSearchQuery('');
            }}
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              aria-label="Rechercher dans les projets"
              placeholder="Rechercher un projet, puis Entrée"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input-background border-0"
            />
          </form>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={handleToggleDarkMode}
            aria-label={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
            className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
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
