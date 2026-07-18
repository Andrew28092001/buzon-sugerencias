import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/new-suggestion/new-suggestion.page').then(m => m.NewSuggestionPage),
  },
  {
    path: 'rating/:id',
    loadComponent: () =>
      import('./pages/rating/rating.page').then(m => m.RatingPage),
  },
];