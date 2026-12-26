import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth_services';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly entrando = signal(false);
  protected readonly erro = signal('');
  protected readonly aviso = signal('');

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  protected entrarComEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, senha } = this.form.getRawValue();
    this.entrar(this.authService.entrarComEmail(email, senha));
  }

  protected entrarComGoogle(): void {
    this.entrar(this.authService.entrarComGoogle());
  }

  protected recuperarSenha(): void {
    this.limparMensagens();

    const email = this.form.controls.email;
    if (email.invalid) {
      email.markAsTouched();
      return;
    }

    this.authService.recuperarSenha(email.value).then(() => {
      this.aviso.set('Se este e-mail tiver uma conta, você vai receber um link para trocar a senha.');
    }).catch((erro) => {
      console.log(erro);
      this.erro.set(this.authService.mensagemDeErro(erro.code));
    });
  }

  private entrar(login: Promise<void>): void {
    this.limparMensagens();
    this.entrando.set(true);

    login.then(() => {
      this.router.navigate(['/']);
    }).catch((erro) => {
      console.log(erro);

      if (erro.code !== 'auth/popup-closed-by-user') {
        this.erro.set(this.authService.mensagemDeErro(erro.code));
      }
    }).finally(() => {
      this.entrando.set(false);
    });
  }

  private limparMensagens(): void {
    this.erro.set('');
    this.aviso.set('');
  }
}