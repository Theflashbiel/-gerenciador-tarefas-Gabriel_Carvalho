import { Injectable, computed, inject, signal } from '@angular/core';
import { Auth, authState } from '@angular/fire/auth';
import {
  CollectionReference, Firestore, addDoc, collection, collectionData,
  deleteDoc, doc, getDoc, orderBy, query, updateDoc,
} from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs';
import { NovaTarefa, Status, Tarefa } from '../models/tarefa_modelo';

export type TipoErro = 'conexao' | 'nao-encontrada' | 'servidor';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  private readonly lista = signal<Tarefa[]>([]);
  private readonly estaCarregando = signal(true);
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

  private inscricao?: Subscription;

  constructor() {
    authState(this.auth).subscribe(() => this.carregar());
  }

  public carregar(): void {
    this.inscricao?.unsubscribe();
    this.lista.set([]);
    this.limparErro();
    this.estaCarregando.set(false);

    if (!this.auth.currentUser) return;

    if (!navigator.onLine) {
      this.tratarErro({ code: 'unavailable' });
      return;
    }

    this.estaCarregando.set(true);

    this.inscricao = this.ouvirTarefas$().subscribe({
      next: tarefas => {
        this.lista.set(tarefas);
        this.estaCarregando.set(false);
      },
      error: erro => {
        this.tratarErro(erro);
        this.estaCarregando.set(false);
      },
    });
  }

  public buscarPorId(id: string): Promise<Tarefa> {
    return getDoc(doc(this.colecao(), id)).then((documento) => {
      if (!documento.exists()) throw { code: 'not-found' };

      return { ...documento.data(), id: documento.id } as Tarefa;
    });
  }

  public adicionar(dados: NovaTarefa): Promise<void> {
    return this.salvar(() => addDoc(this.colecao(), dados));
  }

  public atualizar(id: string, dados: Partial<NovaTarefa>): Promise<void> {
    return this.salvar(() => updateDoc(doc(this.colecao(), id), dados));
  }

  public remover(id: string): Promise<void> {
    return this.salvar(() => deleteDoc(doc(this.colecao(), id)));
  }

  public limparErro(): void {
    this.mensagemErro.set('');
    this.tipoDoErro.set(null);
  }

  private colecao(): CollectionReference {
    return collection(this.firestore, 'users', this.auth.currentUser!.uid, 'tarefas');
  }

  private ouvirTarefas$(): Observable<Tarefa[]> {
    const consulta = query(this.colecao(), orderBy('prazo'));

    return collectionData(consulta, { idField: 'id' }) as Observable<Tarefa[]>;
  }

  private salvar(acao: () => Promise<unknown>): Promise<void> {
    this.limparErro();

    const resposta = navigator.onLine ? acao() : Promise.reject({ code: 'unavailable' });

    return resposta.then(() => {}).catch((erro) => {
      this.tratarErro(erro);
      throw erro;
    });
  }

  private tratarErro(erro: { code?: string }): void {
    let tipo: TipoErro = 'servidor';
    let mensagem = 'Algo deu errado. Tente de novo.';

    if (erro.code === 'unavailable') {
      tipo = 'conexao';
      mensagem = 'Sem conexão com o servidor.';
    }

    if (erro.code === 'not-found') {
      tipo = 'nao-encontrada';
      mensagem = 'Esta tarefa não existe mais.';
    }

    this.mensagemErro.set(mensagem);
    this.tipoDoErro.set(tipo);
  }
}