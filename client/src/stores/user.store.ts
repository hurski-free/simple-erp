import { defineStore } from 'pinia';
import type { IAuthMeDto } from '../model-types/IAuth.model';

interface IUserState {
  isAuthenticated: boolean;
  uid: string | null;
  name: string | null;
  grantedRoles: unknown[];
}

export const useUserStore = defineStore('user', {
  state: () => ({
    isAuthenticated: false,
    uid: null,
    name: null,
    grantedRoles: [],
  } as IUserState),
  actions: {
    /**
     * Only set state, request must be outside
     */
    signIn(payload: IAuthMeDto) {
      this.isAuthenticated = true;
      
      this.uid = payload.uid;
      this.name = payload.name;
      // this.grantedRoles = payload.grantedRoles;
      
      localStorage.setItem('auth', JSON.stringify({
        hasAuth: true,
      }));
    },
    /**
     * Only set state, request must be outside
     */
    signOut() {
      this.isAuthenticated = false;
      this.name = null;
      this.grantedRoles = [];

      localStorage.removeItem('auth');
    }
  },
})
