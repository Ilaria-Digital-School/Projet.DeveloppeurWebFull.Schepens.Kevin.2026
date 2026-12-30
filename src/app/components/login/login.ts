import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators, FormBuilder, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UtilisateurService } from '../../services/utilisateur-service';
import { AuthService } from '../../services/auth-service';
import { Utilisateurs } from '../../interfaces/utilisateurs';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private utilisateurService = inject(UtilisateurService);
  private authService = inject(AuthService);
  protected cdr = inject(ChangeDetectorRef);


  loginForm!:FormGroup;
  errorMessage = signal('');

  ngOnInit() {
    this.loginForm = this.formBuilder.group ({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(8)]],
    })
  }

  login() {
    if(!this.loginForm.invalid) {
      const loginFormValue = this.loginForm.value;
      this.utilisateurService.utilisateurLogin(loginFormValue).subscribe ({
        next: (result:Utilisateurs[]) => {
          if (result.length > 0) {
            let utilisateurActuel = result[0];
            this.authService.loginAuth(utilisateurActuel);
            if(utilisateurActuel.role === "Admin") this.router.navigate(['agenda']);
            else this.router.navigate(['']); 
          }

          else {
            this.errorMessage.set("Identifiants incorrects");
          }
        },

        error: (err:any) => {
          console.log(err);
          alert("Identifiants incorrects");
        }
      })
    }

    else {
      alert("Merci de compléter les champs de connexion");
      this.loginForm.markAllAsTouched();
    }
  }
}
