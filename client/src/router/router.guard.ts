import router from '.';
import { useUserStore } from '../stores/user.store';

export default function setupRouterGuard() {
  const userStore = useUserStore();

  router.beforeEach((to, _from) => {
    if (to.meta.requiresAuth && !userStore.isAuthenticated) {
      return `/sign-in?redirect=${to.path}`;
    }
  });
}