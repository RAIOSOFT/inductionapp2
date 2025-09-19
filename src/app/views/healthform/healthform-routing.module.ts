import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FitnessComponent } from './fitness/fitness.component';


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
        component: FitnessComponent,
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
export class HealthformRoutingModule { }
