import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserinterfaceComponent } from './userinterface/userinterface.component';
import { UserprofileComponent } from './userprofile/userprofile.component';
const routes: Routes = [

  { path: '', redirectTo: 'interface', pathMatch: 'full' }, 
  { path: 'interface', component: UserinterfaceComponent },  
   { path: 'profil', component: UserprofileComponent },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
