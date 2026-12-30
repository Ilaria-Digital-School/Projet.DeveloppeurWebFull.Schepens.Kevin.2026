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

export const routes: Routes = [
    { path : "", component:Accueil },
    { path : "soins", component:Soins },
    { path : "onglerie", component:Onglerie }, 
    { path : "epilations", component:Epilations }, 
    { path : "beaute", component:Beaute },
    { path : "rdv", component:PrendreRDV}, 
    { path : "about", component:About },
    { path : "login", component:Login }, 
    { path: "signup", component:Signup }
];
