import type { RouteObject } from 'react-router';
import { Counterparties } from './pages/Counterparties';
import { Orders } from './pages/Orders';
import { MainLayout } from './layouts/MainLayout';

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Orders />,
      },
      {
        path: '/counterparties',
        element: <Counterparties />,
      },
    ],
  },
] as RouteObject[];