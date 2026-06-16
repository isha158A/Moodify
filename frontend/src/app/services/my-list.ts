import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MyList {

  private http = inject(HttpClient);
  private myListSubject = new BehaviorSubject<any[]>([]);
  myList$ = this.myListSubject.asObservable();
  private baseUrl = 'http://localhost:3000/api/user';

  private getHeaders() {
    const token = localStorage.getItem('token');
    console.log("TOKEN:", localStorage.getItem('token'));
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  addToList(movie: any) {
  return this.http.post<any>(
    `${this.baseUrl}/my-list`,
    movie,
    this.getHeaders()
    
  ); 
}
removeFromList(id: number) {
  return this.http.delete<any>(
    `${this.baseUrl}/my-list/${id}`,
    this.getHeaders()
  );
}
getMyList() {
  return this.http.get<any>(
    `${this.baseUrl}/my-list`,
    this.getHeaders()
  );
}
}