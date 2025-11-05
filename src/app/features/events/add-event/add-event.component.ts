import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css'] // ❌ c'était "styleUrl" → ✅ "styleUrls"
})
export class AddEventComponent {

  eventForm = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.pattern('[a-zA-Z]*')]),
    desc: new FormControl('', [Validators.required, Validators.minLength(30)]),
    date: new FormControl('', Validators.required),
    prix: new FormControl('', [Validators.required, Validators.pattern('^\\d+(\\.\\d+)?$')]),
    nbPlace: new FormControl('', [Validators.required, Validators.pattern('^[1-9][0-9]?$|^100$')]),
    image: new FormControl(''),
    place: new FormGroup({
      gov: new FormControl(''),
      prov: new FormControl(''),
      postal_code: new FormControl('')
    })
  });

  add() {
    console.log(this.eventForm.value); // ✅ affiche les valeurs du formulaire
  }
}
