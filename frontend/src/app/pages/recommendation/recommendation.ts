import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Movieservices } from '../../services/movieservices';
import { Preference } from '../../services/preference';
import { CommonModule } from '@angular/common';
import { Subject, switchMap, of, takeUntil } from 'rxjs';
import type { Mood } from '../../types/moods';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-recommendation',
  standalone: true,
  imports: [CommonModule,RouterLink ],
  templateUrl: './recommendation.html',
  styleUrl: './recommendation.css',
})
export class Recommendation implements OnInit, OnDestroy {
  movieService = inject(Movieservices);
  router = inject(Router);
  pref = inject(Preference);
  route = inject(ActivatedRoute);

  private destroy$ = new Subject<void>();

  movies: any[] = [];
  loading = false;

  mood: Mood = 'happy';
  genre = '';
  region = '';

  ngOnInit() {
    this.loading = true;

    this.route.queryParams
      .pipe(
        takeUntil(this.destroy$),

        switchMap((params) => {
          this.mood = (params['mood'] as Mood) || 'happy';
          this.genre = params['genre'] || '28';
          this.region = params['region'] || 'en-US';

          const parts = (this.region || 'en-US').split('-');
          const lang = parts[0] || 'en';
          const regionCode = parts[1] || 'US';

          return this.movieService
            .getRecommendationsByMood({
              mood: this.mood,
              genre: this.genre,
              language: `${lang}-${regionCode}`,
              region: regionCode,
            })
            .pipe(
              switchMap((res) => {
                if (!res.results || res.results.length === 0) {
                  return this.movieService.getRecommendationsByMood({
                    mood: this.mood,
                    genre: this.genre,
                    language: 'en-US',
                    region: regionCode,
                  });
                }
                return of(res);
              })
            );
        })
      )
      .subscribe({
        next: (res) => {
          this.movies = res.results || [];
          this.loading = false;
        },
        error: (err) => {
          console.error('Recommendation error:', err);
          this.loading = false;
        },
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
