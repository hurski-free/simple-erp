import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { AuthApi } from './AuthApi';
import { useUserStore } from '../stores/user.store';
import router from '../router';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, withCredentials: true });

export type ApiError = AxiosError<{ message: string }>;

// endpoints that should not trigger automatic token refresh
// const AUTH_ENDPOINTS = ['/auth/sign-in', '/auth/refresh', '/auth/sign-out'];
const EXCLUDE_ROUTE = '/auth/';
const INCLUDE_ROUTE = '/auth/me';

const MESSAGES_TRIGGERING_REFRESH = ['Access token is missing', 'Access roles changed', 'Access token is invalid'];

// token refreshing flag
let isRefreshing = false;
// queue of requests waiting for token refresh
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (error?: unknown) => void;
}> = [];

// function to process queue after token refresh
const processQueue = (error: Error | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });

  failedQueue = [];
};

export function setupAxios() {
  api.interceptors.response.use(
    (response) => response,
    async (error: ApiError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
      // check if this is a 401 error and the request was not a retry
      if (error.response?.status === 401 && originalRequest && !originalRequest._retry && MESSAGES_TRIGGERING_REFRESH.includes(error.response?.data?.message)) {
        // ignore auth endpoints
        if (originalRequest.url && originalRequest.url?.includes(EXCLUDE_ROUTE) && !originalRequest.url?.includes(INCLUDE_ROUTE)) {
          return Promise.reject(error);
        }
  
        // if token is already refreshing, add request to queue
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then(() => {
              // after token refresh, repeat original request
              return api(originalRequest);
            })
            .catch((err) => {
              return Promise.reject(err);
            });
        }
  
        originalRequest._retry = true;
        isRefreshing = true;
  
        try {
          // refresh token
          const userProfile = await AuthApi.refresh();
          const userStore = useUserStore();
          
          // update store with new user data
          // access token lives for 10 minutes (600 seconds)
          userStore.signIn(userProfile);
  
          // process queue successfully
          processQueue(null);
  
          // repeat original request
          return api(originalRequest);
        } catch (refreshError) {
          // if token refresh failed, process queue with error
          processQueue(refreshError as Error);
  
          // if refresh also returned 401, then refresh token expired - sign out user
          const refreshAxiosError = refreshError as ApiError;
          if (refreshAxiosError.response?.status === 401) {
            const userStore = useUserStore();
            userStore.signOut();
  
            // if the route requires authentication, redirect to sign in page
            if (router.currentRoute.value.meta.requiresAuth) {
              router.push('/sign-in');
            }
          }
  
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }
  
      return Promise.reject(error);
    },
  );
}

export default api;