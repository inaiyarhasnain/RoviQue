export type UserRole = 'ROLE_CUSTOMER' | 'ROLE_STORE';

export interface ApiResponse<T> {
  message: string;
  status: number;
  data: T;
}

export interface SignupRequest {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface UserProfile {
  id: number;
  name: string;
  username: string;
  email: string;
  role: UserRole | string;
}

export interface DecodedJwt {
  sub: string;
  role?: UserRole | string;
  iat?: number;
  exp?: number;
}
