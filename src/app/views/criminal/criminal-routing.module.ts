import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CriminalFormComponent } from './criminal-form/criminal-form.component';


const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'section1'
  },
  {
    path: 'section1',
    component: CriminalFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CriminalRoutingModule { }
