import type { RouteObject } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectDetail from './pages/ProjectDetail';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projetos/:projectId', element: <ProjectDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
