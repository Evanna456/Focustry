export default interface Sessions {
  user_id: number;
  session_id: string;
  session_token: string;
  role_id: number;
  ip_address: string;
  created_at: Date;
  session_expiry: Date;
}
