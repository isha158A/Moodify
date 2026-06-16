import { Component, Input, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { MovieCard } from "../movie-card/movie-card";
import { CommonModule } from '@angular/common';
import { Movie } from '../../types/movie';
import { MyList } from '../../services/my-list';
import { Router } from '@angular/router';
import { Swiper } from 'swiper';
import { tmdbConfig } from '../../../main';
import 'swiper/css';
import 'swiper/css/navigation';
@Component({
  selector: 'app-movie-category',
  standalone:true,
  imports: [CommonModule,
    MovieCard],
  templateUrl: './movie-category.html',
  styleUrl: './movie-category.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MovieCategory {
  myListService = inject(MyList)  ;
@Input() title="";
@Input() movieList: Movie[]=[];
@Input() movies!: Movie[];
tmdbConfig=tmdbConfig;
trackByMovieId(index: number, movie: Movie): number {
  return movie.id;
}
slidesPerViewCount() {
  return this.movieList.length >= 5 ? 5 : this.movieList.length;
}
constructor(private router: Router) {}
openMovie(id: number) {
  this.router.navigate(['/movie', id]);
}
moviess = [
  { image: 'https://picsum.photos/id/1011/600/400' },
  { image: 'https://picsum.photos/id/1015/600/400' },
  { image: 'https://picsum.photos/id/1016/600/400' },
  { image: 'https://picsum.photos/id/1020/600/400' },
];


}
