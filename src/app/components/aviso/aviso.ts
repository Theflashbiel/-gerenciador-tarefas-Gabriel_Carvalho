import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-aviso',
  styleUrl: './aviso.css',
  templateUrl: './aviso.html',
})
export class Aviso {
  @Input() tipo: 'carregando' | 'erro' = 'carregando';
  @Input({ required: true }) mensagem!: string;
  @Input() textoBotao = '';
  @Output() acao = new EventEmitter<void>();
}