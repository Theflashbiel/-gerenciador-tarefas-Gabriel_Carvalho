import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth_services';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);

  protected sair(): void {
    if (!confirm('Tem certeza que deseja sair?')) return;

    this.authService.sair().then(() => {
      this.router.navigate(['/login']);
    }).catch((erro) => {
      console.log(erro);
    });
  }
}