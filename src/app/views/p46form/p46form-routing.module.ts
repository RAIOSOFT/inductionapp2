import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PformComponent } from './pform/pform.component';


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
        component: PformComponent,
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
export class P46formRoutingModule { }
