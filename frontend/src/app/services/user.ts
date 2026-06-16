import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class User {

  private baseUrl = 'http://localhost:3000/api/user';

  constructor(private http: HttpClient) {}

  getProfile(token: string) {
    return this.http.get(`${this.baseUrl}/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  updateProfile(data: any, token: string) {
    return this.http.put(`${this.baseUrl}/update`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  deleteAccount(token: string) {
    return this.http.delete(`${this.baseUrl}/delete`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}