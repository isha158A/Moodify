import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {

  http = inject(HttpClient);

  signup(user: any) {
    return this.http.post('http://localhost:3000/api/auth/signup', user);
  }

  login(email: string, password: string) {
    return this.http.post('http://localhost:3000/api/auth/signin', {
      email,
      password
    });
  }
}