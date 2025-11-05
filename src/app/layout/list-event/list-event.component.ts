import { Event } from './../../models/event';
import { Component } from '@angular/core';
@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
  listEvent : Event []= [
    {id:1,titre:"Concert de Rock",description:"Un concert de rock avec des groupes locaux.",date:new Date("2026-11-15"),lieu:"Salle des Fêtes",prix:30,organisateurId:1,imageUrl:"assets/images/event.png",nbplaces:100,nbLikes:45},
    {id:2,titre:"Exposition d'Art",description:"Une exposition d'art contemporain.",date:new Date("2024-12-01"),lieu:"Galerie d'Art",prix:15,organisateurId:2,imageUrl:"assets/images/event.png",nbplaces:50,nbLikes:30},
    {id:3,titre:"Atelier de Cuisine",description:"Apprenez à cuisiner des plats italiens.",date:new Date("2025-11-20"),lieu:"Centre Culinaire",prix:50,organisateurId:3,imageUrl:"assets/images/event.png",nbplaces:20,nbLikes:10}

]

click(event:Event){
  event.nbLikes+=1;
}

 

invalidee (event:Event) {
    return event.date < (new Date());
}

}


