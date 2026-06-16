import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movieservices } from '../../services/movieservices';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Trailer } from '../trailer/trailer';
import { MyList } from '../../services/my-list';
import { Subject, takeUntil } from 'rxjs';
import { tmdbConfig } from '../../../main';
import { MovieCategory } from "../movie-category/movie-category";

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, FormsModule, Trailer, MovieCategory],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private route = inject(ActivatedRoute);
  private movieService = inject(Movieservices);
  private myListService = inject(MyList);
  private location = inject(Location);
  movie: any;
  trailerKey: string = '';
  showTrailer = false;
  showOverview = false;
  myList: any[] = [];
  tmdbConfig = tmdbConfig;
  similarMovies: any;
  constructor(private cd: ChangeDetectorRef) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
      this.movieService.getSimilarMovies(id).subscribe((result: any) => {
    this.similarMovies = result.results;
    this.cd.detectChanges();
  });
    this.movieService
      .getMovieDetails(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.movie = res;
      });

    this.movieService
      .getMovieVideos(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe((videoRes: any) => {
        const trailer = videoRes.results.find(
          (v: any) => v.type === 'Trailer' && v.site === 'YouTube',
        );
        if (trailer) this.trailerKey = trailer.key;
      });
    this.myListService
      .getMyList()
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.myList = res.myList;
         this.cd.detectChanges();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  isInList(movie: any): boolean {
  if (!movie || !this.myList) return false;
  return this.myList.some((m) => m.id === movie.id);
}
 toggleMyList(movie: any) {
  if (!movie) return;

  if (this.isInList(movie)) {
    this.myList = this.myList.filter(m => m.id !== movie.id);

    this.myListService.removeFromList(movie.id).subscribe();
  } else {
    const newMovie = {
      id: movie.id,
      title: movie.title || movie.original_title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
    };

    this.myList = [...this.myList, newMovie];

    this.myListService.addToList(newMovie).subscribe();
  }
}
  goBack() {
    this.location.back();
  }

  openTrailer() {
    this.showTrailer = true;
    document.body.style.overflow = 'hidden';
  }

  closeTrailer() {
    this.showTrailer = false;
    document.body.style.overflow = 'auto';
  }

  @HostListener('document:keydown.escape')
  handleEscape() {
    if (this.showTrailer) this.closeTrailer();
  }

  toggleOverview() {
    this.showOverview = !this.showOverview;
  }
}
