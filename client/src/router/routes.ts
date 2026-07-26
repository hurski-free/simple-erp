import { type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layouts/Main.layout.vue'),
    children: [
      {
        path: 'dashboard',
        component: () => import('../pages/Dashboard.page.vue'),
      },
      {
        path: 'orders',
        component: () => import('../pages/Orders.page.vue'),
      },
      {
        path: 'categories',
        component: () => import('../pages/handbooks/Categories.page.vue'),
      },
      {
        path: 'tags',
        component: () => import('../pages/handbooks/Tags.page.vue'),
      },
    ],
  },
  {
    path: '/auth',
    component: () => import('../layouts/Auth.layout.vue'),
    children: [
      {
        path: 'sign-in',
        component: () => import('../pages/auth/SignIn.page.vue'),
      },
    ],
  },
  ...(import.meta.env.DEV ? [
    {
      path: '/playground',
      component: () => import('../layouts/Empty.layout.vue'),
      children: [],
    },
  ] : []),
];

export default routes
