import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { inject } from '@angular/core';
import { Movieservices } from '../../services/movieservices';
import { tmdbConfig } from '../../../main';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [CommonModule,RouterModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
route = inject(ActivatedRoute);
movieService = inject(Movieservices);
tmdbConfig =tmdbConfig;
movies: any[] = [];

ngOnInit() {
  this.route.queryParams.subscribe(params => {
    const query = params['q'];

    if (query) {
      this.movieService.searchMovies(query).subscribe((res: any) => {
        this.movies = res.results;
      });
    }
  });
}
}
