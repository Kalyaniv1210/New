import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { DetailsComponent } from './pages/details/details';  // your details page
import { Moviedetails } from './pages/moviedetails/moviedetails'; // the standalone one

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'details', component: DetailsComponent },
  { path: 'movie/:id', component: Moviedetails }, // fixed path & component
];
