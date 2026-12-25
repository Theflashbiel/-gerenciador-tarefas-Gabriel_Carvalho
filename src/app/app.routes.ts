import { Routes } from '@angular/router';
import { sairSemsalvarGuard } from './guards/sair-semsalvar-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
    title: 'Entrar',
  },
  {
    path: '',
    loadComponent: () => import('./pages/lista/lista').then(m => m.Lista),
    title: 'Minhas tarefas',
  },
  {
    path: 'nova',
    loadComponent: () => import('./pages/tarefa-form/tarefa-form').then(m => m.TarefaForm),
    canDeactivate: [sairSemsalvarGuard],
    title: 'Nova tarefa',
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./pages/tarefa-form/tarefa-form').then(m => m.TarefaForm),
    canDeactivate: [sairSemsalvarGuard],
    title: 'Editar tarefa',
  },
  { path: '**', redirectTo: '' },
];