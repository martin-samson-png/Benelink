export interface User {
  id: string;
  avatar?: string | null;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string | null;
  roles: string[];
  createdAt: string;
  updatedAt: string;
}
