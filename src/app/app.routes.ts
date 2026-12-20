import { Routes } from '@angular/router';
import { sairSemsalvarGuard } from './guards/sair-semsalvar-guard';
import { Lista } from './pages/lista/lista';
import { TarefaForm } from './pages/tarefa-form/tarefa-form';

export const routes: Routes = [
  { path: '', component: Lista, title: 'Minhas tarefas' },
  {
    path: 'nova',
    component: TarefaForm,
    canDeactivate: [sairSemsalvarGuard],
    title: 'Nova tarefa',
  },
  {
    path: 'editar/:id',
    component: TarefaForm,
    canDeactivate: [sairSemsalvarGuard],
    title: 'Editar tarefa',
  },
  { path: '**', redirectTo: '' },
];