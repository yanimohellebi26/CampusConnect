/**
 * Configuration React Router
 * Routes de l'application Campus Connect
 */

import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

// Layouts
import { AppLayout } from '../layouts/AppLayout';
import { PublicLayout } from '../layouts/PublicLayout';

// Pages
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { Dashboard } from '../pages/Dashboard';
import { ProfilePage } from '../pages/ProfilePage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { ChatPage } from '../pages/ChatPage';
import { ResourcesPage } from '../pages/ResourcesPage';
import { InternshipsPage } from '../pages/InternshipsPage';
import { OpportunitiesPage } from '../pages/OpportunitiesPage';
import { EventsPage } from '../pages/EventsPage';
import { PortfolioGenerator } from '../pages/PortfolioGenerator';
import { PortfolioShowcase } from '../pages/PortfolioShowcase';
import { PortfolioMinimal } from '../pages/PortfolioMinimal';
import { PortfolioDark } from '../pages/PortfolioDark';
import { PortfolioColorful } from '../pages/PortfolioColorful';
import { PortfolioProfessional } from '../pages/PortfolioProfessional';
import { PortfolioGlass } from '../pages/PortfolioGlass';

export const router = createBrowserRouter([
  // Routes publiques
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage onNavigate={(page) => window.location.href = `/${page}`} />,
      },
      {
        path: '/login',
        element: (
          <PublicRoute>
            <LoginPage onNavigate={(page) => window.location.href = `/${page}`} />
          </PublicRoute>
        ),
      },
      // Portfolios publics
      {
        path: '/portfolio/:username',
        element: <PortfolioShowcase onNavigate={(page) => window.location.href = `/${page}`} />,
      },
      {
        path: '/portfolio/:username/minimal',
        element: <PortfolioMinimal />,
      },
      {
        path: '/portfolio/:username/dark',
        element: <PortfolioDark />,
      },
      {
        path: '/portfolio/:username/colorful',
        element: <PortfolioColorful />,
      },
      {
        path: '/portfolio/:username/professional',
        element: <PortfolioProfessional />,
      },
      {
        path: '/portfolio/:username/glass',
        element: <PortfolioGlass />,
      },
    ],
  },

  // Routes protégées (nécessitent authentification)
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/profile',
        element: <ProfilePage />,
      },
      {
        path: '/profile/:userId',
        element: <ProfilePage />,
      },
      {
        path: '/projects',
        element: <ProjectsPage onNavigate={(page) => window.location.href = `/${page}`} />,
      },
      {
        path: '/projects/:projectId',
        element: <ProjectDetailPage onNavigate={(page) => window.location.href = `/${page}`} />,
      },
      {
        path: '/chat',
        element: <ChatPage />,
      },
      {
        path: '/chat/:channelId',
        element: <ChatPage />,
      },
      {
        path: '/resources',
        element: <ResourcesPage />,
      },
      {
        path: '/internships',
        element: <InternshipsPage />,
      },
      {
        path: '/opportunities',
        element: <OpportunitiesPage />,
      },
      {
        path: '/events',
        element: <EventsPage />,
      },
      {
        path: '/portfolio/generator',
        element: <PortfolioGenerator />,
      },
    ],
  },

  // 404
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
