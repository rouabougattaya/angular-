import { Component, OnInit } from '@angular/core';

import { Product } from '../../models/product';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

   user:string ="roua";
   title: string = "rourou1" ;

   listProduct: Product []= [ { id: 1, cin: 22 ,titre: "Produit 1" }];

   isTrue = true;

   list = ['list1','Hello']

   produit : Product = { id: 1, cin: 22 ,titre: "Produit 1" }
     
  isAvailable:boolean=true;

  imgSource = 'https://robohash.org/xp?set=set4';
  alt='hhhhhhhhhhhh';

  color = 'red';
  categorie = 'clothes';

  nameDetails = 'tfola hethi esmha  <b>roua</b>';

  name:string="rouaa";

  
  listnumber : string  []= ["20","10","2"];
  /**
   * 1 ->goog
   * 2-> bad 
   * 3-> so bad 
   * 
   */


  user2 = {
    nom :' rourou ',
    pr : 'bougattaya',
    color : 'blue '

  }

   getData():string {
    return new Date().toLocaleDateString();
   }

   constructor () {}
   ngOnInit(): void {

   

   }
}
