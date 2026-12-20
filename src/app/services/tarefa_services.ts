import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { NovaTarefa, Status, Tarefa } from '../models/tarefa_modelo';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/tarefas';

  private readonly lista = signal<Tarefa[]>([]);

  public readonly tarefas = this.lista.asReadonly();

  public readonly total = computed(() => this.lista().length);
  public readonly totalConcluidas = computed(
    () => this.lista().filter(t => t.status === Status.CONCLUIDA).length
  );

  public carregar$(): Observable<Tarefa[]> {
    return this.http.get<Tarefa[]>(this.url).pipe(
      tap(tarefas => this.lista.set(tarefas)),
    );
  }

  public buscarPorId$(id: number): Observable<Tarefa> {
    return this.http.get<Tarefa>(`${this.url}/${id}`);
  }

  public adicionar$(dados: NovaTarefa): Observable<Tarefa> {
    return this.http.post<Tarefa>(this.url, dados).pipe(
      tap(nova => this.lista.update(tarefas => [...tarefas, nova])),
    );
  }

  public atualizar$(id: number, dados: Partial<NovaTarefa>): Observable<Tarefa> {
    return this.http.patch<Tarefa>(`${this.url}/${id}`, dados).pipe(
      tap(editada => this.lista.update(
        tarefas => tarefas.map(t => (t.id === id ? editada : t)),
      )),
    );
  }

  public remover$(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this.lista.update(tarefas => tarefas.filter(t => t.id !== id))),
    );
  }
}