import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa_services';
import { NovaTarefa, Prioridade, Status } from '../../models/tarefa_modelo';
import { Aviso } from '../../components/aviso/aviso';

@Component({
  imports: [FormsModule, RouterLink, Aviso],
  selector: 'app-tarefa-form',
  styleUrl: './tarefa-form.css',
  templateUrl: './tarefa-form.html',
})
export class TarefaForm {
  protected readonly tarefaService = inject(TarefaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly cdr = inject(ChangeDetectorRef);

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
    this.tarefaService.limparErro();
    const idDaUrl = this.route.snapshot.paramMap.get('id');
    if (idDaUrl === null) return;

    this.idEdicao = Number(idDaUrl);

    this.tarefaService.buscarPorId$(this.idEdicao).subscribe({
      next: ({ id, ...resto }) => {
        this.dados = resto;
        this.cdr.markForCheck();
      },
      error: () => this.router.navigate(['/']),
    });
  }

  protected get tituloValido(): boolean {
    return this.dados.titulo.trim().length > 0;
  }

  protected salvar(): void {
    if (!this.tituloValido) return;

    const dados = { ...this.dados, titulo: this.dados.titulo.trim() };

    const requisicao$ = this.idEdicao !== null
      ? this.tarefaService.atualizar$(this.idEdicao, dados)
      : this.tarefaService.adicionar$(dados);

    requisicao$.subscribe(() => this.router.navigate(['/']));
  }
}