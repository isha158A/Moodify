import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  user: any = {};
  watchlist: any[] = [];

  showEdit = false;
  editData: any = {};

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getProfile();
  }

getProfile() {
  const token = localStorage.getItem('token');
   console.log("TOKEN:", token);
  this.http.get('http://localhost:3000/api/user/profile', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).subscribe((res: any) => {
    this.user = res.user;
  });
}

  fetchWatchlist(ids: number[]) {
    ids.forEach((id) => {
      this.http
        .get(`https://api.themoviedb.org/3/movie/${id}?api_key=YOUR_API_KEY`)
        .subscribe((movie: any) => {
          this.watchlist.push(movie);
        });
    });
  }

  openEdit() {
    this.editData = { ...this.user };
    this.showEdit = true;
  }

  closeEdit() {
    this.showEdit = false;
  }

  updateProfile() {
    this.http.put('http://localhost:3000/api/user/update', this.editData).subscribe(() => {
      this.user = this.editData;
      this.closeEdit();
    });
    
  }
  fetchMovieLists(id: number) {
  if (!id || id === 0) {
    console.error("Invalid movie ID:", id);
    return;
  }

  this.http.get(`https://api.themoviedb.org/3/movie/${id}/lists?api_key=YOUR_API_KEY`)
    .subscribe({
      next: (res) => console.log(res),
      error: (err) => console.error(err)
    });
}
}
