import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TipoErro } from '../../services/tarefa_services';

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
  @Input() tipoErro: TipoErro | null = null;

  protected readonly imagens: Record<TipoErro, string> = {
    conexao: 'erros/pikachu.png',
    'nao-encontrada': 'erros/sasuke.png',
    servidor: 'erros/meliodas.png',
  };
  @Output() acao = new EventEmitter<void>();
}