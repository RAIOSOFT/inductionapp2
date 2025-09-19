import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { WorkingagreementComponent } from './workingagreement/workingagreement.component';


const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Theme'
    },
    children: [
      {
        path: '',
        redirectTo: 'work'
      },
      {
        path: 'work',
        component: WorkingagreementComponent,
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
export class AgreementRoutingModule { }
