import { Routes } from '@angular/router';
import { Wheather } from './wheather/wheather';
import { Home } from './home/home';
import { Wbgt } from './wbgt/wbgt';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'wheather', component: Wheather },
  { path: 'wbgt', component: Wbgt },
  { path: 'home', component: Home },
  { path: '**', redirectTo: 'home' },
];
