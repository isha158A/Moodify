import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, input } from '@angular/core';
import { Movie } from '../../types/movie';
import { tmdbConfig } from '../../../main';
import { ViewChild, ElementRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-movie-card',
  standalone:true,
  imports: [CommonModule,RouterModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MovieCard {
@Input() movie!:Movie;
tmdbConfig=tmdbConfig;
@ViewChild('slider') slider!: ElementRef;
scrollRight() {
  this.slider.nativeElement.scrollLeft += 500;
}

scrollLeft() {
  this.slider.nativeElement.scrollLeft -= 500;
}
constructor(private router: Router) {}

openMovie(id: number) {
  this.router.navigate(['/movie', id]);
}
}

