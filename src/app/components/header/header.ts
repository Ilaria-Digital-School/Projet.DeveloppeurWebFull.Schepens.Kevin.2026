import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private router = inject(Router);
  private authService = inject(AuthService);

  utilisateurActuel = this.authService.utilisateurActuel;

  logOut() {
    this.authService.logoutAuth();
    this.router.navigate(['login']);
  }
  
}
