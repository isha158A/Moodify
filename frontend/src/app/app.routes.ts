import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { AuthGuard } from './guards/auth-guard';
import { Signup } from './pages/signup/signup';
import { MovieDetails } from './pages/movie-details/movie-details';
import { Profile } from './pages/profile/profile';
import { Mylist } from './pages/mylist/mylist';
import { Layout } from './layout/layout';
import { Account } from './pages/account/account';
import { Recommendation } from './pages/recommendation/recommendation';
import { Trailer } from './pages/trailer/trailer';

export const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  {
    path: '',
    component: Layout,
    children: [
      { path: 'profile', component: Profile },
      { path: 'mylist', component: Mylist },
      { path: 'account', component: Account },
      {path: 'recommendation',component: Recommendation,},
      { path: 'home', component: Home, canActivate: [AuthGuard] },
      { path: 'movie/:id', component: MovieDetails, canActivate: [AuthGuard] },
      { path: 'movie-details/:id', component: MovieDetails, canActivate: [AuthGuard] },
      { path: 'trailer/:id', component: Trailer, canActivate: [AuthGuard] },
      {
        path: 'search',
        loadComponent: () => import('./pages/search/search').then((m) => m.Search),
      },
    ],
  },
  // { path: '**', redirectTo: 'login' },
];
