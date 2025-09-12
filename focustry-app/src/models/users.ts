export interface Users {
  id: number;
  role: string;
  role_id: number;
  firstname: string;
  lastname: string;
  email: string;
  username: string;
  password: string;
  mfa_token: string;
  mfa_token_expiry: Date;
  rem_token: string;
  rem_token_expiry: Date;
  created_at: Date;
  account_expiry: Date;
}


