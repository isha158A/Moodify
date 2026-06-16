import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { MovieCategory } from '../movie-category/movie-category';
import { Movieservices } from '../../services/movieservices';
import { tmdbConfig } from '../../../main';
import { Movie } from '../../types/movie';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { GenreComponent } from '../genre/genre';
import { Region } from '../region/region';
import { Mood as MoodComponent } from '../mood/mood';
import { Preference } from '../../services/preference';
import { MovieCard } from "../movie-card/movie-card";
import { Sidebar } from "../sidebar/sidebar";
import type { Mood as MoodType } from '../../types/moods';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCategory, RouterLink, GenreComponent, Region, MoodComponent, MovieCard, Sidebar],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})

export class Home {
  
  movieService = inject(Movieservices);
  router = inject(Router);
  popularMovies: Movie[] = [];
  topRatedMovies: Movie[] = [];
  upcommingMovies: Movie[] = [];
  nowPlayingMovies: Movie[] = [];
  bannerMovie!: any;
  tmdbConfig = tmdbConfig;
  recommendedMovies: Movie[] = [];
selectedMood: MoodType = 'happy';
selectedGenre = '';
selectedRegion = 'en-US';
 constructor(private cd: ChangeDetectorRef,public pref: Preference) {}
onMoodSelected(mood: MoodType) {
  this.selectedMood = mood;

  this.movieService.getRecommendationsByMood({
    mood,
    genre: this.pref.getPreferences().genre,
    region: this.pref.getPreferences().region
  }).subscribe((res: any) => {
    this.recommendedMovies = res.results || [];
  });
}
onGenreSelected(genre: string) {
  this.selectedGenre = genre;

  this.movieService.getRecommendationsByMood({
    mood: this.selectedMood,
    genre,
    region: this.selectedRegion
  }).subscribe((res: any) => {
    this.recommendedMovies = res.results || [];
  });
}
onRegionSelected(region: string) {
  this.selectedRegion = region;

  this.movieService.getRecommendationsByMood({
    mood: this.selectedMood,
    genre: this.pref.getPreferences().genre,
    region
  }).subscribe((res: any) => {
    this.recommendedMovies = res.results || [];
  });
}
  ngOnInit() {

  this.movieService.getPopularMovies().subscribe((result: any) => {

    this.popularMovies = result.results;

    this.bannerMovie = this.popularMovies[0];

    this.movieService
      .getMovieDetails(this.bannerMovie.id)
      .subscribe((details: any) => {

        this.bannerMovie = {
          ...this.bannerMovie,

          genres: details.genres.map((g: any) => g.name),

          cast: details.credits.cast
            .slice(0, 5)
            .map((c: any) => c.name),
        };

        this.cd.detectChanges();
      });

  }); // ← YOU WERE MISSING THIS

  this.movieService.getTopRatedMovies().subscribe((result: any) => {
    this.topRatedMovies = result.results;
    this.cd.detectChanges();
  });

  this.movieService.getNowPlayingMovies().subscribe((result: any) => {
    this.nowPlayingMovies = result.results;
    this.cd.detectChanges();
  });

  this.movieService.getUpcomingMovies().subscribe((result: any) => {
    this.upcommingMovies = result.results;
    this.cd.detectChanges();
  });

  this.pref.preferences$.subscribe(pref => {

    if (!pref.mood && !pref.genre && !pref.region) return;

    this.selectedMood = pref.mood;
    this.selectedGenre = pref.genre;
    this.selectedRegion = pref.region;

    this.movieService.getRecommendationsByMood({
      mood: pref.mood,
      genre: pref.genre,
      region: pref.region
    }).subscribe((res: any) => {

      this.recommendedMovies = res.results || [];
      this.cd.detectChanges();

    });

  });

}
handleGenerate(data: any) {
  this.pref.setMood(data.mood);
  this.pref.setGenre(data.genre);
  this.pref.setRegion(data.region);
 this.router.navigate(['/recommendation'], {
  queryParams: {
    mood: data.mood,
    genre: data.genre,
    region: data.region
  }
});
}

}
