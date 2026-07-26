import { Api } from './Api';
import type {
  IAuthSignInRequest,
  IAuthMeDto,
} from '../model-types/IAuth.model';

export class AuthApi extends Api {
  static async me() {
    return this.get<IAuthMeDto>('/auth/me');
  }

  static async signIn(data: IAuthSignInRequest) {
    return this.post<IAuthSignInRequest, IAuthMeDto>('/auth/sign-in', data);
  }

  static async signOut() {
    return this.post<undefined, void>('/auth/sign-out');
  }

  static async refresh() {
    return this.post<undefined, IAuthMeDto>('/auth/refresh');
  }
}
