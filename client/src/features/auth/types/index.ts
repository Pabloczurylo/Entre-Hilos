export interface AuthUser {
  sub: string;
  email: string;
  name: string;
  picture?: string;
}

export interface AuthSessionResponse {
  token: string;
  user: AuthUser;
}
