import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { register } from 'swiper/element/bundle';
import { environment } from './environments/environment';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

register();

bootstrapApplication(App, {
  ...appConfig, 
  providers: [
    ...(appConfig.providers || []), 
    provideAnimations(),
    provideToastr({
      positionClass: 'toast-bottom-center', 
      timeOut: 3000,
      closeButton: true,
      progressBar: true,
    }),
  ],
}).catch((err) => console.error(err));
export const LOGO_URL =
  'https://cdn.cookielaw.org/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png';
  const API_KEY = environment.API_KEY;
const accessToken = environment.access_token;
export const BG_IMG_URL =
  'https://assets.nflxext.com/ffe/siteui/vlv3/a09bb938-2d90-42ae-986e-5a3e4abf9e77/8eb1e781-3494-4aa4-9405-268ca6473e4c/IN-en-20231113-popsignuptwoweeks-perspective_alpha_website_large.jpg';
export const tmdbConfig = {
    baseUrl: environment.baseUrl,
  imagePath: 'https://image.tmdb.org/t/p/w1280',
  logoPath: 'https://image.tmdb.org/t/p/w500',
  API_KEY: environment.API_KEY,
  accessToken: environment.access_token  
};
 
