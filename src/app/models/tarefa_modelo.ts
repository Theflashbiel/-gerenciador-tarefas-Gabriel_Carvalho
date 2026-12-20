export enum Prioridade {
  BAIXA = 'Baixa',
  MEDIA = 'Média',
  ALTA = 'Alta',
}

export enum Status {
  PENDENTE = 'Pendente',
  EM_ANDAMENTO = 'Em andamento',
  CONCLUIDA = 'Concluída',
}

export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  status: Status;
  prazo: string; 
}


export type NovaTarefa = Omit<Tarefa, 'id'>;

export type Filtro = 'todas' | 'atrasadas' | Status;

export function estaAtrasada(tarefa: Tarefa): boolean {
  if (tarefa.status === Status.CONCLUIDA || !tarefa.prazo) return false;
  const fimDoPrazo = new Date(`${tarefa.prazo}T23:59:59`);
  return fimDoPrazo < new Date();
}