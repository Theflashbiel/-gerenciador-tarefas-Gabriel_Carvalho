import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { AuthService } from './services/auth_services';
import { TarefaService } from './services/tarefa_services';

@Component({
  imports: [RouterOutlet, Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly authService = inject(AuthService);
  private readonly tarefaService = inject(TarefaService);

  ngOnInit(): void {
    this.tarefaService.carregar$().subscribe();
  }
}