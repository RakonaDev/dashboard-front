export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  roles: string[];
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string | null;
  expiresIn?: number;
  user: AuthUser;
}