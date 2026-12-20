import { CanDeactivateFn } from '@angular/router';

export interface TemAlteracoes {
  temAlteracoes(): boolean;
}

export const sairSemsalvarGuard: CanDeactivateFn<TemAlteracoes> = pagina => {
  if (!pagina.temAlteracoes()) return true;

  return confirm('Você tem alterações não salvas. Quer sair mesmo assim?');
};