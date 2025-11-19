export interface SignUpForm {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  terms: boolean;
}

export interface SignInForm {
  email: string;
  password: string;
}
