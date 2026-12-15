/**
 * Layout principal de l'application (routes protégées)
 * Inclut Navigation + Header + Chatbot
 */

import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { Header } from '../components/Header';
import { Chatbot } from '../components/Chatbot';
import { VisitorBanner } from '../components/VisitorBanner';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Sidebar */}
      <Navigation 
        currentPage={window.location.pathname.slice(1)} 
        onNavigate={(page) => window.location.href = `/${page}`} 
      />

      {/* Main content area (pt-16 : hauteur du Header, qui est en position fixe) */}
      <div className="ml-64 pt-16 min-h-screen flex flex-col">
        {/* Header */}
        <Header 
          onToggleDarkMode={() => document.documentElement.classList.toggle('dark')} 
        />

        <VisitorBanner />

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      {/* Chatbot disponible sur toutes les pages */}
      <Chatbot />
    </div>
  );
}
