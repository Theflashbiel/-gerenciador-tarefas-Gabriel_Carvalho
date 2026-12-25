import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa_services';
import { Filtro as TipoFiltro, Status, estaAtrasada } from '../../models/tarefa_modelo';
import { Card } from '../../components/card/card';
import { Filtro } from '../../components/filtro/filtro';
import { Aviso } from '../../components/aviso/aviso';

@Component({
  imports: [RouterLink, Card, Filtro, Aviso],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  protected readonly tarefaService = inject(TarefaService);

 
  protected readonly filtro = signal<TipoFiltro>('todas');

 
  protected readonly tarefasFiltradas = computed(() => {
    const tarefas = this.tarefaService.tarefas();
    const filtro = this.filtro();

    if (filtro === 'todas') return tarefas;
    if (filtro === 'atrasadas') return tarefas.filter(t => estaAtrasada(t));
    return tarefas.filter(t => t.status === filtro);
  });

   protected recarregar(): void {
    this.tarefaService.carregar();
  }

  protected mudarStatus(id: string, status: Status): void {
    this.tarefaService.atualizar(id, { status }).catch((erro) => {
      console.log(erro);
    });
  }

  protected remover(id: string): void {
    if (confirm('Tem certeza que deseja remover esta tarefa?')) {
      this.tarefaService.remover(id).catch((erro) => {
        console.log(erro);
      });
    }
  }
}