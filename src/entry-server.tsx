import React from 'react';
import { renderToString } from 'react-dom/server';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { projectsData } from './data/projects';
import { routes } from './routes';
import { homeMeta, notFoundMeta, projectMeta } from './seo/meta';

export { SITE_URL } from './seo/meta';

export const pages = [homeMeta, ...projectsData.map(projectMeta), notFoundMeta];

export const render = (path: string) =>
  renderToString(
    <React.StrictMode>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </React.StrictMode>
  );
