import { Service, signal } from '@angular/core';
import { Utilisateurs } from '../interfaces/utilisateurs';

@Service()
export class AuthService {

    utilisateurActuel = signal<Utilisateurs | null>(
        JSON.parse(localStorage.getItem('connectedUser') || 'null')
    );

    loginAuth(utilisateur:Utilisateurs) {
        localStorage.setItem('connectedUser', JSON.stringify(utilisateur));
        this.utilisateurActuel.set(utilisateur);
    }

    logoutAuth() {
        localStorage.removeItem('connectedUser');
        this.utilisateurActuel.set(null);
    }


}
