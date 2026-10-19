export interface User {
  id?: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  avatar?: string;
  role?: 'user' | 'admin';
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}
