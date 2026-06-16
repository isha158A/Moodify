import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tmdbConfig } from '../../main';
import { Movie } from '../types/movie';
import { BehaviorSubject } from 'rxjs';
type Mood = 'happy' | 'sad' | 'excited' | 'chill' | 'scared' | 'romantic';
const MOOD_GENRE_MAP: Record<Mood, number[]> = {
  happy: [35, 16],
  sad: [18],
  excited: [28, 878],
  chill: [99, 10770],
  scared: [27],
  romantic: [10749],
};
const REGION_LANG_MAP: Record<string, string> = {
  'hi-IN': 'hi',
  'ta-IN': 'ta',
  'te-IN': 'te',
  'ml-IN': 'ml',
  'bn-IN': 'bn',
  'pa-IN': 'pa',
  'kn-IN': 'kn',
  'mr-IN': 'mr',

  'en-US': 'en',
  'en-GB': 'en',

  'ko-KR': 'ko',
  'ja-JP': 'ja',

  'fr-FR': 'fr',
  'es-ES': 'es',
  'de-DE': 'de',
  'it-IT': 'it',
  'zh-CN': 'zh',
  'ru-RU': 'ru',
  'ar-SA': 'ar',
};

const GENRE_ID_MAP: Record<string, number> = {
  Action: 28,
  Comedy: 35,
  Drama: 18,
  Horror: 27,
  Thriller: 53,
  'Sci-Fi': 878,
  'Science Fiction': 878,
  Romance: 10749,
  Animation: 16,
};
@Injectable({ providedIn: 'root' })
export class Movieservices {
  private http = inject(HttpClient);
  private searchSubject = new BehaviorSubject<Movie[]>([]);
  searchResults$ = this.searchSubject.asObservable();

  getPopularMovies() {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=${tmdbConfig.API_KEY}`,
    );
  }
  getNowPlayingMovies() {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1&api_key=${tmdbConfig.API_KEY}`,
    );
  }

  getTopRatedMovies() {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1&api_key=${tmdbConfig.API_KEY}`,
    );
  }
  getUpcomingMovies() {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1&api_key=${tmdbConfig.API_KEY}`,
    );
  }
  getMovieVideos(id: number) {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${tmdbConfig.API_KEY}`,
    );
  }
  getSimilarMovies(id: number) {
  return this.http.get(
    `${tmdbConfig.baseUrl}/movie/${id}/recommendations?api_key=${tmdbConfig.API_KEY}`
  );
}
  searchMovies(query: string) {
    return this.http.get(
      `${tmdbConfig.baseUrl}/search/movie?api_key=${tmdbConfig.API_KEY}&query=${query}`,
    );
  }

  getMovieDetails(id: number) {
    return this.http.get(
      `${tmdbConfig.baseUrl}/movie/${id}?api_key=${tmdbConfig.API_KEY}&append_to_response=videos,credits`,
    );
  }
  getMovieLists(id: number) {
    return this.http.get(
      `https://api.themoviedb.org/3/movie/${id}/lists?api_key=${tmdbConfig.API_KEY}`,
    );
  }
  private myListKey = 'myList';

  getMyList(): any[] {
    return JSON.parse(localStorage.getItem(this.myListKey) || '[]');
  }

  addToMyList(movie: any) {
    const list = this.getMyList();

    if (!list.find((m) => m.id === movie.id)) {
      list.push(movie);
      localStorage.setItem(this.myListKey, JSON.stringify(list));
    }
  }

  removeFromMyList(id: number) {
    const list = this.getMyList().filter((m) => m.id !== id);
    localStorage.setItem(this.myListKey, JSON.stringify(list));
  }

  isInMyList(id: number): boolean {
    return this.getMyList().some((m) => m.id === id);
  }
getMoviesByTime(filters: { maxMinutes: number; genre?: string; page?: number; language?: string }) {
    const genreId =
      filters.genre && filters.genre !== 'All' ? GENRE_ID_MAP[filters.genre] : undefined;
      const lang = filters.language || 'en-US'; 

    let url =
      `${tmdbConfig.baseUrl}/discover/movie?api_key=${tmdbConfig.API_KEY}` +
      `&language=${lang}` +
      `&sort_by=vote_average.desc` +
      `&vote_count.gte=50` +
      `&with_runtime.gte=40` +
      `&page=${filters.page || 1}`;

    if (filters.maxMinutes < 999) {
      url += `&with_runtime.lte=${filters.maxMinutes}`;
    }
    if (genreId) {
      url += `&with_genres=${genreId}`;
    }

    return this.http.get<any>(url);
  }
  
  getRecommendationsByMood(params: {
  mood: Mood;
  genre?: string;
  region?: string;
  language?: string;
  page?: number;
}) {
  const moodKey = params.mood.toLowerCase() as Mood;
const moodGenres = MOOD_GENRE_MAP[moodKey] || [];
  const genreId =
    params.genre && isNaN(Number(params.genre))
      ? GENRE_ID_MAP[params.genre]
      : Number(params.genre);

  const finalGenres = genreId ? [genreId] : moodGenres;

  const randomPage = Math.floor(Math.random() * 5) + 1;

  let sortBy = 'popularity.desc';
  if (moodKey === 'sad') sortBy = 'vote_average.desc';
  if (moodKey === 'chill') sortBy = 'release_date.desc';

  let url =
    `${tmdbConfig.baseUrl}/discover/movie?api_key=${tmdbConfig.API_KEY}` +
    `&with_genres=${finalGenres.join(',')}` +
    `&sort_by=${sortBy}` +
    `&vote_count.gte=50` +
    `&page=${randomPage}`;

  if (params.region) {
    url += `&region=${params.region}`;
  }

  return this.http.get<any>(url);
}
  discoverMovies(filters: { genre?: string; region?: string; sortBy?: string; page?: number }) {
    const genreId = filters.genre ? GENRE_ID_MAP[filters.genre] : undefined;
    const lang = filters.region ? REGION_LANG_MAP[filters.region] : undefined;

    let url =
      `${tmdbConfig.baseUrl}/discover/movie?api_key=${tmdbConfig.API_KEY}` +
      `&language=en-US` +
      `&sort_by=${filters.sortBy || 'popularity.desc'}` +
      `&vote_count.gte=50` +
      `&page=${filters.page || 1}`;

    if (genreId) url += `&with_genres=${genreId}`;
    if (lang) url += `&with_original_language=${lang}`;

    return this.http.get<any>(url);
  }

  formatRuntime(mins: number): string {
    if (!mins) return 'N/A';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? (m > 0 ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
  }
  getPosterUrl(path: string | null): string {
    if (!path) return 'assets/no-poster.png';
    return `https://image.tmdb.org/t/p/w500${path}`;
  }
 getMovieCredits(id: number) {
  return this.http.get(
    `${tmdbConfig.baseUrl}/movie/${id}/credits?api_key=${tmdbConfig.API_KEY}`
  );
}
}
