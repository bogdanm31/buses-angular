import { Routes } from '@angular/router';

export const routes: Routes = [{
  path: '',
  pathMatch: 'full',
  loadComponent() {
    return import('./views/home/home.component').then(
      m => m.HomeComponent
    )
  }
}, {
  path: 'stations/:id',
  pathMatch: 'full',
  loadComponent() {
    return import('./views/station/station.component').then(
      m => m.StationComponent
    )
  }
}, {
  path: 'stops/:id',
  pathMatch: 'full',
  loadComponent() {
    return import('./views/stop/stop.component').then(
      m => m.StopComponent
    )
  }
}];
