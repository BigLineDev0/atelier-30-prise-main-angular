import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-idee',
  imports: [],
  standalone:true,
  templateUrl: './card-idee.html',
  styleUrl: './card-idee.css',
})

// Enfant - muet, affiche seulement ce qu'on lui donne
export class CardIdee {
  @Input() titre!:string // recoit
  @Input() description!:string // recoit

  vote = 0
  voter(): void{
    this.vote++
  }
}
