import { HistoriqueClientPrestations } from "./historique-client-prestations";

export interface Utilisateurs {
    
    //infos utilisateurs site
    nom:string;
    prenom:string;
    email:string;
    motDePasse:string;
    role:string;
    id:string;

    //coordonnées
    adresse:string;
    phoneNumber:string;

    //infos client
    interets:string[];
    historique:HistoriqueClientPrestations[];
    fidelite:number;
}
