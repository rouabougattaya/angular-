import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {


  // Les routes paramétrées

  constructor(private actR : ActivatedRoute )
  {}
  
    id!: Number;

    ngOnInit(): void {

      this.recupId ()
    }

     recupId()
    {
      //ecouter html ma ytbadl ma n3mle relod 
     //this.id= Number (this.actR.snapshot.paramMap.get('x'));   // jibli id wola a3mli capture a3la id mawojoud fi path 

     this.actR.paramMap.subscribe(params => this.id = Number(params.get('x'))

     )
    }
  }


