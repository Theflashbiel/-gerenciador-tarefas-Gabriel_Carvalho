import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa_services';
import { NovaTarefa, Prioridade, Status } from '../../models/tarefa_modelo';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-tarefa-form',
  styleUrl: './tarefa-form.css',
  templateUrl: './tarefa-form.html',
})
export class TarefaForm {
  private readonly tarefaService = inject(TarefaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly prioridades = Object.values(Prioridade);
  protected readonly listaStatus = Object.values(Status);

  protected idEdicao: number | null = null;

  protected dados: NovaTarefa = {
    titulo: '',
    descricao: '',
    prioridade: Prioridade.MEDIA,
    status: Status.PENDENTE,
    prazo: '',
  };

  constructor() {
  
    const idDaUrl = this.route.snapshot.paramMap.get('id');
    if (idDaUrl === null) return;

    const tarefa = this.tarefaService.buscarPorId(Number(idDaUrl));
    if (!tarefa) {
      this.router.navigate(['/']); 
      return;
    }

    
    const { id, ...resto } = tarefa;
    this.idEdicao = id;
    this.dados = { ...resto };
  }

  protected get tituloValido(): boolean {
    return this.dados.titulo.trim().length > 0;
  }

  protected salvar(): void {
    if (!this.tituloValido) return;

    const dados = { ...this.dados, titulo: this.dados.titulo.trim() };

    if (this.idEdicao !== null) {
      this.tarefaService.atualizar(this.idEdicao, dados); 
    } else {
      this.tarefaService.adicionar(dados);                
    }

    this.router.navigate(['/']);
  }
}