/**
 * Composant PublicRoute
 * Redirige vers dashboard si déjà authentifié
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface PublicRouteProps {
  children: React.ReactNode;
}

export function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();

  // Chargement en cours
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Déjà authentifié - Redirection vers dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Non authentifié - Afficher la route
  return <>{children}</>;
}
