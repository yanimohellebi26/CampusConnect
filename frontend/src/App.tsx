import { useEffect } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './campus/queries';
import { useSession } from './campus/session';
import { Announcements } from './pages/Announcements';
import { Credits } from './pages/Credits';
import { Events, NewEvent } from './pages/Events';
import { Dashboard, Landing } from './pages/Home';
import { Login } from './pages/Login';
import { Privacy } from './pages/Privacy';
import { Profile } from './pages/Profile';
import { ProjectDetail } from './pages/ProjectDetail';
import { EditProject, NewProject } from './pages/ProjectForm';
import { Projects } from './pages/Projects';
import { Resources } from './pages/Resources';
import { Rooms } from './pages/Rooms';
import { Broken, Loading, NotFound } from './ui/Screens';
import { Shell } from './ui/Shell';

const pages: RouteObject[] = [
  { path: '/', element: <Landing /> },
  { path: '/login', element: <Login /> },
  { path: '/credits', element: <Credits /> },
  { path: '/confidentialite', element: <Privacy /> },
  {
    element: <Shell />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/projects', element: <Projects /> },
      { path: '/projects/new', element: <NewProject /> },
      { path: '/projects/:projectId', element: <ProjectDetail /> },
      { path: '/projects/:projectId/edit', element: <EditProject /> },
      { path: '/events', element: <Events /> },
      { path: '/events/new', element: <NewEvent /> },
      { path: '/annonces', element: <Announcements /> },
      { path: '/resources', element: <Resources /> },
      { path: '/chat/:roomId?', element: <Rooms /> },
      { path: '/profile', element: <Profile /> },
      {
        path: '/portfolio/generator',
        // Les thèmes et leur feuille de style ne se chargent qu'ici.
        lazy: async () => ({ Component: (await import('./pages/PortfolioGenerator')).PortfolioGenerator }),
      },
    ],
  },
  {
    path: '/portfolio/:username/:theme?',
    lazy: async () => ({ Component: (await import('./pages/PortfolioShowcase')).PortfolioShowcase }),
  },
  // Anciennes adresses, réunies sur une page.
  { path: '/opportunities', element: <Navigate to="/annonces" replace /> },
  { path: '/internships', element: <Navigate to="/annonces" replace /> },
  { path: '*', element: <NotFound /> },
];

export const routes: RouteObject[] = [
  { errorElement: <Broken />, hydrateFallbackElement: <Loading />, children: pages },
];

const router = createBrowserRouter(routes);

export function App() {
  useEffect(() => {
    void useSession.getState().restore();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
