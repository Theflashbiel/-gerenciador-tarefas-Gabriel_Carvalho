import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth_services';
import { textoObrigatorio, senhasIguais } from '../../validadores/validadores';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly salvando = signal(false);
  protected readonly erro = signal('');

   protected readonly form = this.fb.group({
    nome: ['', textoObrigatorio],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    confirmarSenha: ['', [Validators.required, Validators.minLength(6)]],
  }, { validators: senhasIguais });
  protected cadastrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nome, email, senha } = this.form.getRawValue();

    this.erro.set('');
    this.salvando.set(true);

    this.authService.cadastrar(nome.trim(), email, senha).then(() => {
      alert('Cadastro feito! Verifique seu e-mail (e o spam).');
      this.router.navigate(['/login']);
    }).catch((erro) => {
      console.log(erro);
      this.erro.set(this.authService.mensagemDeErro(erro.code));
    }).finally(() => {
      this.salvando.set(false);
    });
  }
}