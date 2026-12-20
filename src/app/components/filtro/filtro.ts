import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Filtro as TipoFiltro, Status } from '../../models/tarefa_modelo';

@Component({
  imports: [],
  selector: 'app-filtro',
  styleUrl: './filtro.css',
  templateUrl: './filtro.html',
})
export class Filtro {
  @Input() filtroAtual: TipoFiltro = 'todas';            
  @Output() filtroMudou = new EventEmitter<TipoFiltro>(); 

  protected readonly opcoes: { valor: TipoFiltro; texto: string }[] = [
    { valor: 'todas', texto: 'Todas' },
    { valor: Status.PENDENTE, texto: 'Pendentes' },
    { valor: Status.EM_ANDAMENTO, texto: 'Em andamento' },
    { valor: Status.CONCLUIDA, texto: 'Concluídas' },
    { valor: 'atrasadas', texto: 'Atrasadas' },
  ];
}