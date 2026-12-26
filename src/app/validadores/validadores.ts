import { AbstractControl, ValidationErrors } from '@angular/forms';

export function textoObrigatorio(campo: AbstractControl<string>): ValidationErrors | null {
  return campo.value.trim() ? null : { obrigatorio: true };
}

export function prazoNaoPassado(campo: AbstractControl<string>): ValidationErrors | null {
  if (!campo.value) return null;

  const fimDoPrazo = new Date(`${campo.value}T23:59:59`);
  return fimDoPrazo < new Date() ? { prazoPassado: true } : null;
}

export function senhasIguais(form: AbstractControl): ValidationErrors | null {
  const { senha, confirmarSenha } = form.value;
  return senha === confirmarSenha ? null : { senhasDiferentes: true };
}