export interface IAuthMeDto {
  uid: string;
  name: string;
  email: string;
}

export interface IAuthSignInRequest {
  email: string;
  password: string;
}
