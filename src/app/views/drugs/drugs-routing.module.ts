import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DrugformComponent } from './drugform/drugform.component';


const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Theme'
    },
    children: [
      {
        path: '',
        redirectTo: 'section1'
      },
      {
        path: 'section1',
        component: DrugformComponent,
        data: {
          title: 'Typography'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DrugsRoutingModule { }
