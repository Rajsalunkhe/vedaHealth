import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { 
    path: 'home', 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) 
  },
  { 
    path: 'health-tips', 
    loadComponent: () => import('./pages/health-tips/health-tips.component').then(m => m.HealthTipsComponent) 
  },
  { 
    path: 'health-tips/:id', 
    loadComponent: () => import('./pages/health-tips/health-tips.component').then(m => m.HealthTipsComponent) 
  },
  { 
    path: 'resources', 
    loadComponent: () => import('./pages/resources/resources.component').then(m => m.ResourcesComponent) 
  },
  { 
    path: 'suvarana-sathva', 
    loadComponent: () => import('./pages/suvarana-sathva/suvarana-sathva.component').then(m => m.SuvaranaSathvaComponent) 
  },
  { 
    path: 'ask-shweta', 
    loadComponent: () => import('./pages/ask-shweta/ask-shweta.component').then(m => m.AskShwetaComponent) 
  },
  { path: '**', redirectTo: 'home' }
];
