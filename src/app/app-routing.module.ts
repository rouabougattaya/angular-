import { UserModule } from './user/user.module';
import { UserinterfaceComponent } from './user/userinterface/userinterface.component';
import { DetailsComponent } from './layout/details/details.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { NotFoundComponent } from './layout/not-found/not-found.component';
import { ListEventComponent } from './layout/list-event/list-event.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  { path: 'home', component: HomeComponent },  // page d'accueil
  { path: 'events', component: ListEventComponent,  //Configuration de < child routes >  ( ma ynjmech html y9ra URL donc n5dmou houni )
    children:[
      {path:'eventdetails/:x' , component:DetailsComponent}
    ]
  },  
 
   {path:'user', loadChildren:()=>import('./user/user.module').then(m=>m.UserModule)},
   { path: '**', component: NotFoundComponent }
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
