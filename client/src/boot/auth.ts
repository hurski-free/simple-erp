import { useUserStore } from "../stores/user.store";
import { AuthApi } from "../api/AuthApi";
import router from "../router";

export default async function bootAuth() {
  const userStore = useUserStore();

  const auth = JSON.parse(localStorage.getItem('auth') || '{}');

  if (auth.hasAuth) {
    try {
      const userProfile = await AuthApi.me();
      userStore.signIn(userProfile);
    } catch (error) {
      console.error(error);
      userStore.signOut();
    }
  }

  if (!userStore.isAuthenticated && router.currentRoute.value.meta.requiresAuth) {
    router.push(`/auth/sign-in?redirect=${router.currentRoute.value.path}`);
  }
}

export async function refreshUser() {
  const userStore = useUserStore();
  try {
    const userProfile = await AuthApi.refresh();
    userStore.signIn(userProfile);
  } catch (error) {
    userStore.signOut();
    console.error(error);
    throw error;
  }
}