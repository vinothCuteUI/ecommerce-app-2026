export interface User{
    username: string;
    emailId: string;
    mobile: string; 
}

export interface AuthState {
  user: User | null;
}
