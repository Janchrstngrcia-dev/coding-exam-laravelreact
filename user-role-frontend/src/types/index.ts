export interface Role {
  id: number;
  role_name: string;
  description: string;
}

export interface User {
  id: number;
  full_name: string;
  email: string;
  role_id: number | null;
  role?: Role;
}

export interface AuthUser extends User {}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface UserFormData {
  full_name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role_id: number | null;
}

export interface RoleFormData {
  role_name: string;
  description: string;
}