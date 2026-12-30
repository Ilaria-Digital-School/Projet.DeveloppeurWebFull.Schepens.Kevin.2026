import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, AbstractControl } from '@angular/forms';
import { UtilisateurService } from '../../services/utilisateur-service';
import { Router } from '@angular/router';
import { Utilisateurs } from '../../interfaces/utilisateurs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  signupForm!:FormGroup;
  private formBuilder = inject(FormBuilder);
  private utilisateurService = inject(UtilisateurService);
  private router = inject(Router);

  ngOnInit():void {
    this.signupForm = this.formBuilder.group ({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      prenom: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(8)]],
      confirmer_MDP: ['', Validators.required],

      adresse: [''],
      phoneNumber: [''],

      soins: [false],
      onglerie: [false],
      epilations: [false],
      beaute: [false]

    },
    {
      validators: this.checkPasswords
    });
  }

  checkPasswords(control: AbstractControl) {
    const motDePasse = control.get('motDePasse')?.value;
    const confirmer_MDP = control.get('confirmer_MDP')?.value;

    if(motDePasse !== confirmer_MDP) {
      return{passwordMismatch:true};
    }
    return null;
  }

  signUp() {
    const formValue = this.signupForm.value;
    let interets = [];

    if(formValue.soins) interets.push("soins");
    if(formValue.onglerie) interets.push("onglerie");
    if(formValue.epilations) interets.push("epilations");
    if(formValue.beaute) interets.push("beaute");

    const utilisateurFinal:Omit<Utilisateurs, 'historique'> = {
      nom:formValue.nom,
      prenom:formValue.prenom,
      email:formValue.email,
      motDePasse: formValue.motDePasse,
      adresse:formValue.adresse,
      phoneNumber:formValue.phoneNumber,
      interets,
      role:"Utilisateur",
      fidelite:0,

      /* méthode pour générer un id aléatoire, native du navigateur et ne nécessite pas d'import*/
      id:crypto.randomUUID(),
    }

    this.utilisateurService.ajouterUtilisateur(utilisateurFinal).subscribe ({
      next : (result:any) => {
        alert("Inscription réussie !");
        this.router.navigate(["/login"]);
      },
      error : (err:any) => {
        console.log(err);
        alert("Erreur lors de l'inscription");
      }
    })

  }

}
