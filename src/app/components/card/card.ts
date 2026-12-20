import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Prioridade, Status, Tarefa, estaAtrasada } from '../../models/tarefa_modelo';
import { DataBrPipe } from '../../pipes/data_pipe';

@Component({
  imports: [CommonModule, DataBrPipe, RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {

   @Input({ required: true }) tarefa!: Tarefa;      
   @Output() mudarStatus = new EventEmitter<Status>();   
    protected readonly listaStatus = Object.values(Status); 
  @Output() remover = new EventEmitter<number>();  

  protected readonly Prioridade = Prioridade;      

  protected get concluida(): boolean {
    return this.tarefa.status === Status.CONCLUIDA;
  }

  protected get atrasada(): boolean {
    return estaAtrasada(this.tarefa);
  }



}
