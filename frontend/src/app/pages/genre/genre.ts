import { Component, EventEmitter, inject, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Preference } from '../../services/preference';

@Component({
  selector: 'app-genre',
  standalone: true,
  imports: [CommonModule],
   templateUrl: './genre.html',
   styleUrls: ['./genre.css'],
})
export class GenreComponent {

  selectedGenre: string = '';

  genres = [
    { name: 'Action', class: 'action' },
    { name: 'Comedy', class: 'comedy' },
    { name: 'Romance', class: 'romance' },
    { name: 'Thriller', class: 'thriller' },
    { name: 'Drama', class: 'drama' },
    { name: 'Horror', class: 'horror' },
    { name: 'Sci-Fi', class: 'scifi' },
    { name: 'Biography', class: 'biography' },
    { name: 'Animation', class: 'animation' },
    { name: 'Documentary', class: 'documentary' },
    { name: 'Family', class: 'family' },
    { name: 'Mystery', class: 'mystery' }
  ];

prefService = inject(Preference);
@Output() select = new EventEmitter<string>();
selectGenre(genre: any) {
  this.selectedGenre = genre.name;
  this.prefService.setGenre(genre.name);
  this.select.emit(genre.name);
}
}