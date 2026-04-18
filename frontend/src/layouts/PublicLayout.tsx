/**
 * Layout pour les pages publiques (landing, login, portfolios)
 */

import { Outlet } from 'react-router-dom';
import { Chatbot } from '../components/Chatbot';

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Outlet />
      
      {/* Chatbot disponible partout */}
      <Chatbot />
    </div>
  );
}
