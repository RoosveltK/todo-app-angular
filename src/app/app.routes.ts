import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/todo-home/todo-home.component').then(m => m.TodoHomeComponent)
  },
  {
    path: 'post/:id',
    loadComponent: () => import('./pages/todo-detail/todo-detail.component').then(m => m.TodoDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
