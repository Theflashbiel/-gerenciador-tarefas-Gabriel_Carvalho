import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Aviso } from '../../components/aviso/aviso';
import { NovaTarefa, Prioridade, Status } from '../../models/tarefa_modelo';
import { TarefaService } from '../../services/tarefa_services';
import { prazoNaoPassado, textoObrigatorio } from '../../validadores/validadores';
import { TemAlteracoes } from '../../guards/sair-semsalvar-guard';

@Component({
  imports: [ReactiveFormsModule, RouterLink, Aviso],
  selector: 'app-tarefa-form',
  styleUrl: './tarefa-form.css',
  templateUrl: './tarefa-form.html',
})
export class TarefaForm implements TemAlteracoes {
  protected readonly tarefaService = inject(TarefaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly prioridades = Object.values(Prioridade);
  protected readonly listaStatus = Object.values(Status);

  protected readonly salvando = signal(false);
  protected idEdicao: number | null = null;

  protected readonly form = this.fb.group({
    titulo: ['', [textoObrigatorio, Validators.minLength(5), Validators.maxLength(60)]],
    descricao: ['', Validators.maxLength(200)],
    prioridade: [Prioridade.MEDIA],
    status: [Status.PENDENTE],
    prazo: ['', Validators.required],
  });

  constructor() {
    this.tarefaService.limparErro();

    const idDaUrl = this.route.snapshot.paramMap.get('id');
    if (idDaUrl === null) {
      this.form.controls.prazo.addValidators(prazoNaoPassado);
      return;
    }

    this.idEdicao = Number(idDaUrl);

    this.tarefaService.buscarPorId$(this.idEdicao)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: tarefa => {
          this.form.patchValue(tarefa);
          this.form.markAllAsTouched();
        },
        error: () => this.router.navigate(['/']),
      });
  }

  protected get prazoVencido(): boolean {
    const prazo = this.form.controls.prazo;
    const concluida = this.form.controls.status.value === Status.CONCLUIDA;

    return this.idEdicao !== null && !concluida && prazoNaoPassado(prazo) !== null;
  }
  
  public temAlteracoes(): boolean {
    return this.form.dirty;
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valores = this.form.getRawValue();
    const dados: NovaTarefa = { ...valores, titulo: valores.titulo.trim() };

    const requisicao$ = this.idEdicao !== null
      ? this.tarefaService.atualizar$(this.idEdicao, dados)
      : this.tarefaService.adicionar$(dados);

    this.salvando.set(true);

    requisicao$.pipe(finalize(() => this.salvando.set(false))).subscribe(() => {
       this.form.markAsPristine();
      this.router.navigate(['/']);
    });
  }
}