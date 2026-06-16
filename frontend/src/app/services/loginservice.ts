import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";

interface AuthResponse {
  success: boolean;
  token?: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class Loginservice {

  http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(
      'http://localhost:3000/api/auth/signin',
      { email, password }
    );
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

get isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}

logout() {
  localStorage.removeItem('token');
}
}