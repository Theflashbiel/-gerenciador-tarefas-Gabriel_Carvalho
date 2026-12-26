import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { sairSemsalvarGuard } from './guards/sair-semsalvar-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
    title: 'Entrar',
  },
    {
    path: 'cadastro',
    loadComponent: () => import('./pages/cadastro/cadastro').then(m => m.Cadastro),
    title: 'Criar conta',
  },
  {
    path: '',
    loadComponent: () => import('./pages/lista/lista').then(m => m.Lista),
    canActivate: [authGuard],
    title: 'Minhas tarefas',
  },
  {
    path: 'nova',
    loadComponent: () => import('./pages/tarefa-form/tarefa-form').then(m => m.TarefaForm),
    canActivate: [authGuard],
    canDeactivate: [sairSemsalvarGuard],
    title: 'Nova tarefa',
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./pages/tarefa-form/tarefa-form').then(m => m.TarefaForm),
    canActivate: [authGuard],
    canDeactivate: [sairSemsalvarGuard],
    title: 'Editar tarefa',
  },
  { path: '**', redirectTo: '' },
];