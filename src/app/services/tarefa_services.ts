import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap, EMPTY, catchError, finalize } from 'rxjs';
import { NovaTarefa, Status, Tarefa } from '../models/tarefa_modelo';

export type TipoErro = 'conexao' | 'nao-encontrada' | 'servidor';

@Injectable({ providedIn: 'root' })

export class TarefaService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/tarefas';

  private readonly lista = signal<Tarefa[]>([]);

  private readonly estaCarregando = signal(false);
  private readonly mensagemErro = signal('');
  private readonly tipoDoErro = signal<TipoErro | null>(null);
  public readonly tarefas = this.lista.asReadonly();
  public readonly carregando = this.estaCarregando.asReadonly();
  public readonly erro = this.mensagemErro.asReadonly();
  public readonly tipoErro = this.tipoDoErro.asReadonly();

  public readonly total = computed(() => this.lista().length);
  public readonly totalConcluidas = computed(
    () => this.lista().filter(t => t.status === Status.CONCLUIDA).length
  );

   public carregar$(): Observable<Tarefa[]> {
    this.limparErro();
    this.estaCarregando.set(true);

    return this.http.get<Tarefa[]>(this.url).pipe(
      tap(tarefas => this.lista.set(tarefas)),
      catchError(erro => this.tratarErro(erro)),
      finalize(() => this.estaCarregando.set(false)),
    );
  }

  public buscarPorId$(id: number): Observable<Tarefa> {
    return this.http.get<Tarefa>(`${this.url}/${id}`);
  }

  public adicionar$(dados: NovaTarefa): Observable<Tarefa> {
    this.limparErro();

    return this.http.post<Tarefa>(this.url, dados).pipe(
      tap(nova => this.lista.update(tarefas => [...tarefas, nova])),
      catchError(erro => this.tratarErro(erro)),
    );
  }

  public atualizar$(id: number, dados: Partial<NovaTarefa>): Observable<Tarefa> {
    this.limparErro();

    return this.http.patch<Tarefa>(`${this.url}/${id}`, dados).pipe(
      tap(editada => this.lista.update(
        tarefas => tarefas.map(t => (t.id === id ? editada : t)),
      )),
      catchError(erro => this.tratarErro(erro)),
    );
  }

  public remover$(id: number): Observable<void> {
    this.limparErro();

    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this.lista.update(tarefas => tarefas.filter(t => t.id !== id))),
      catchError(erro => this.tratarErro(erro)),
    );
  }

    public limparErro(): void {
      this.mensagemErro.set('');
      this.tipoDoErro.set(null);
  }

    private tratarErro(erro: HttpErrorResponse): Observable<never> {
      let tipo: TipoErro = 'servidor';
      let mensagem = 'Algo deu errado. Tente de novo.';

      if (erro.status === 0) {
        tipo = 'conexao';
        mensagem = 'Sem conexão com o servidor.';
      }

      if (erro.status === 404) {
        tipo = 'nao-encontrada';
        mensagem = 'Esta tarefa não existe mais.';
      }

      this.mensagemErro.set(mensagem);
      this.tipoDoErro.set(tipo);
      return EMPTY;
    }
}
