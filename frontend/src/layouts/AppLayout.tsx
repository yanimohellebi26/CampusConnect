/**
 * Layout principal de l'application (routes protégées)
 * Inclut Navigation + Header + Chatbot
 */

import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { Header } from '../components/Header';
import { Chatbot } from '../components/Chatbot';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Sidebar */}
      <Navigation 
        currentPage={window.location.pathname.slice(1)} 
        onNavigate={(page) => window.location.href = `/${page}`} 
      />

      {/* Main content area */}
      <div className="ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <Header 
          onToggleDarkMode={() => document.documentElement.classList.toggle('dark')} 
        />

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
