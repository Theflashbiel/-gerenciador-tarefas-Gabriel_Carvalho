import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth_services';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly entrando = signal(false);
  protected readonly erro = signal('');

  protected entrar(): void {
    this.erro.set('');
    this.entrando.set(true);

    this.authService.entrarComGoogle().then(() => {
      this.router.navigate(['/']);
    }).catch((erro) => {
      console.log(erro);

      if (erro.code !== 'auth/popup-closed-by-user') {
        this.erro.set('Não foi possível entrar. Tente de novo.');
      }
    }).finally(() => {
      this.entrando.set(false);
    });
  }
}