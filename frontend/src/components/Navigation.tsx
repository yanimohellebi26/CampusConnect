import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Users, FolderKanban, MessageSquare, Briefcase, Calendar, BookOpen, Building2, User, Settings, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavigationProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

const navigationItems = [
  { path: '/dashboard', label: 'Tableau de bord', icon: Home },
  { path: '/profile', label: 'Profil', icon: User },
  { path: '/portfolio/generator', label: 'Générateur Portfolio', icon: Sparkles },
  { path: '/projects', label: 'Projets', icon: FolderKanban },
  { path: '/chat', label: 'Discussions', icon: MessageSquare },
  { path: '/resources', label: 'Ressources', icon: BookOpen },
  { path: '/internships', label: 'Retours de stages', icon: Building2 },
  { path: '/opportunities', label: 'Opportunités', icon: Briefcase },
  { path: '/events', label: 'Événements', icon: Calendar },
];

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-bold">CC</span>
          </div>
          <div>
            <h2 className="font-semibold">Campus Connect</h2>
            <p className="text-xs text-muted-foreground">Étudiants en info</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border space-y-2">
        <div 
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
          onClick={() => navigate('/profile')}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white text-sm font-semibold">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground" />
        </div>
        
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Se déconnecter</span>
        </button>
      </div>
    </aside>
  );
}
