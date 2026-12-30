import { Routes } from '@angular/router';
import { Accueil } from './components/accueil/accueil';
import { Soins } from './components/soins/soins';
import { Onglerie } from './components/onglerie/onglerie';
import { Epilations } from './components/epilations/epilations';
import { Beaute } from './components/beaute/beaute';
import { PrendreRDV } from './components/prendre-rdv/prendre-rdv';
import { About } from './components/about/about';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Contact } from './components/contact/contact';
import { Agenda } from './components/agenda/agenda';
import { authGuard } from './guards/auth-guard';
import { ListeUtilisateurs } from './components/liste-utilisateurs/liste-utilisateurs';

export const routes: Routes = [
    { path : "", component:Accueil },
    { path : "soins", component:Soins },
    { path : "onglerie", component:Onglerie }, 
    { path : "epilations", component:Epilations }, 
    { path : "beaute", component:Beaute },
    { path : "rdv", component:PrendreRDV}, 
    { path : "about", component:About },
    { path : "login", component:Login }, 
    { path : "signup", component:Signup },
    { path : "contact", component:Contact},
    { path : "agenda", component:Agenda, canActivate:[authGuard]}, 
    { path : "liste-utilisateurs", component:ListeUtilisateurs, canActivate:[authGuard]}
];
