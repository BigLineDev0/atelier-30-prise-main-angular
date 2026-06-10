import { Component, signal } from '@angular/core';
import { CardIdee } from './card-idee/card-idee';

@Component({
  selector: 'app-root',
  imports: [CardIdee],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

// Parent - intelligent, possède les données
export class App {
  idees = [
    {id: 1, titre: "Application mobile", description: "Créer une app éducative"},
    {id: 2, titre: "Plateforme e-learning", description: "Cours en ligne"},
    {id: 3,titre: "Gestion bibliothèque",description: "Suivi des emprunts"},
  ]
}
