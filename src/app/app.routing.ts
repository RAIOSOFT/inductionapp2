import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Import Containers
import { DefaultLayoutComponent } from './containers';

import { P404Component } from './views/error/404.component';
import { AuthGuard } from './auth/auth.guard';
import { PrintallComponent } from './views/printall/printall.component';
import { InductioncertificateComponent } from './views/inductioncertificate/inductioncertificate.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'personel',
    pathMatch: 'full',
  },
  // {
  //   path: '404',
  //   component: P404Component,
  //   data: {
  //     title: 'Page 404'
  //   }
  // },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: DefaultLayoutComponent,
    canActivate: [AuthGuard],
    data: {
      title: 'Home'
    },
    children: [
      {
        path: 'personel',
        loadChildren: () => import('./views/personel/personel.module').then(m => m.PersonelModule)
      },
      {
        path: 'p45form',
        loadChildren: () => import('./views/p46form/p46form.module').then(m => m.P46formModule)
      },
      {
        path: 'health',
        loadChildren: () => import('./views/healthform/healthform.module').then(m => m.HealthformModule)
      },
      {
        path: 'criminalconviction',
        loadChildren: () => import('./views/criminal/criminal.module').then(m => m.CriminalModule)
      },
      {
        path: 'drugs&alcohol',
        loadChildren: () => import('./views/drugs/drugs.module').then(m => m.DrugsModule)
      },
      {
        path: 'traininganalysis',
        loadChildren: () => import('./views/trainingdoc/trainingdoc.module').then(m => m.TrainingdocModule)
      },
      {
        path: 'agreement',
        loadChildren: () => import('./views/agreement/agreement.module').then(m => m.AgreementModule)
      },
      {
        path: 'inductionvideo',
        loadChildren: () => import('./views/induction-video/induction-video.module').then(m => m.InductionVideoModule)
      },
      {
        path: 'contractfile',
        loadChildren: () => import('./views/contract/contract.module').then(m => m.ContractModule)
      },
      {
        path: 'printall',
        component: PrintallComponent
      },
      {
        path: 'inductioncertificate',
        component: InductioncertificateComponent
      }
    ]
  },
  { path: '**', component: P404Component }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
