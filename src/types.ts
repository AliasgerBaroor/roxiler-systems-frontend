import type { ChangeEvent } from 'react';

export type Role = 'admin' | 'user' | 'owner';

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  role: Role;
  rating?: number | null;
}

export interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  rating: number | null;
  my_rating: number | null;
}

export interface Sort {
  by: string;
  order: 'asc' | 'desc';
}

export type FieldChange = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

export interface AuthResponse {
  token: string;
  user: SessionUser;
}
