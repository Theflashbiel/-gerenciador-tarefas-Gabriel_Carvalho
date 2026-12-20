import { Routes } from '@angular/router';
import { Lista } from './pages/lista/lista';
import { TarefaForm } from './pages/tarefa-form/tarefa-form';

export const routes: Routes = [
  { path: '', component: Lista, title: 'Minhas tarefas' },
  { path: 'nova', component: TarefaForm, title: 'Nova tarefa' },
  { path: 'editar/:id', component: TarefaForm, title: 'Editar tarefa' },
  { path: '**', redirectTo: '' },
];