import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Utilisateurs } from '../interfaces/utilisateurs';

@Service()
export class UtilisateurService {
    utilisateursURL:string = "http://localhost:3000/utilisateurs";
    private httpClient = inject(HttpClient);

    ajouterUtilisateur(utilisateurObject:Omit<Utilisateurs, 'historique'>) {
        return this.httpClient.post(this.utilisateursURL, utilisateurObject);
    }

    utilisateurLogin(loginData:{email:string, motDePasse:string}) {
        return this.httpClient.get<Utilisateurs[]>(this.utilisateursURL, {params: {
            email: loginData.email,
            motDePasse: loginData.motDePasse
        }});
    }

    getAllUsers() {
        return this.httpClient.get<Utilisateurs[]>(this.utilisateursURL);
    }

    sauvegarderEdition (utilisateur:Utilisateurs) {
        return this.httpClient.put(this.utilisateursURL + "/" + utilisateur.id, utilisateur);
    }

    supprimerUtilisateur(utilisateur:Utilisateurs) {
        return this.httpClient.delete(this.utilisateursURL + "/" + utilisateur.id);
    }
}
