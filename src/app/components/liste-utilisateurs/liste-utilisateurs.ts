import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UtilisateurService } from '../../services/utilisateur-service';
import { Utilisateurs } from '../../interfaces/utilisateurs';

@Component({
  imports: [FormsModule],
  selector: 'app-liste-utilisateurs',
  styleUrl: './liste-utilisateurs.css',
  templateUrl: './liste-utilisateurs.html',
})
export class ListeUtilisateurs {
  private utilisateurService = inject(UtilisateurService);
  private cdr = inject(ChangeDetectorRef);
  protected listeUtilisateurs = signal<Utilisateurs[]>([]);

  editID: string | null=null;
  brouillonUtilisateur: Utilisateurs | null=null;

  ngOnInit() {
    this.chargerListeUtilisateurs();
  }

  chargerListeUtilisateurs() {
    this.utilisateurService.getAllUsers().subscribe ({
      next: (result:Utilisateurs[]) => {
        this.listeUtilisateurs.set(result);
      },
      error: (err:any) => {
        console.log(err);
        alert("Erreur lors de la récupération de la liste utilisateurs");
      }
    })
  }

  sauvegarderEdition(brouillonUtilisateur:Utilisateurs) {
    if (brouillonUtilisateur != null) {
      this.utilisateurService.sauvegarderEdition(brouillonUtilisateur).subscribe ({
        next: (result:any) => {
          
          this.listeUtilisateurs.update((listeUtilisateurs) => 
            listeUtilisateurs.map((utilisateur) => 
              utilisateur.id === result.id ? result : utilisateur
            )
          )
          this.editID = null;
          this.brouillonUtilisateur = null;
          alert("Utilisateur modifié avec succès");
        },
        error: (err:any) => {
          console.log(err);
          alert("Erreur lors de la modification de l'utilisateur");
        }
      })
    } else {
        alert("Sauvegarde impossible");
    }
  }

  annulerEdition() {
    this.editID = null;
    this.brouillonUtilisateur = null;
  }

  editerUtilisateur(utilisateur:Utilisateurs) {
    this.editID = utilisateur.id;
    this.brouillonUtilisateur = ({...utilisateur});

  }

  supprimerUtilisateur (utilisateur:Utilisateurs) {
    this.utilisateurService.supprimerUtilisateur(utilisateur).subscribe ({
      next: (result:any) => {
        alert("Utilisateur supprimé avec succès");
        this.chargerListeUtilisateurs();
      },
      error: (err:any) => {
        alert("Erreur lors de la suppression de l'utilisateur");
      }
    })
  }


}
