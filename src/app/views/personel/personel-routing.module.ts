import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { Psec1Component } from './psec1/psec1.component';
import { Psec2Component } from './psec2/psec2.component';
import { Psec3Component } from './psec3/psec3.component';
import { Psec4Component } from './psec4/psec4.component';
import { Psec5Component } from './psec5/psec5.component';
import { Psec6Component } from './psec6/psec6.component';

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
        component: Psec1Component,
        data: {
          title: 'Colors'
        }
      },
      {
        path: 'section2',
        component: Psec2Component,
        data: {
          title: 'Typography'
        }
      },
      {
        path: 'section3',
        component: Psec3Component,
        data: {
          title: 'Typography'
        }
      },
      {
        path: 'section4',
        component: Psec4Component,
        data: {
          title: 'Typography'
        }
      },
      {
        path: 'section5',
        component: Psec5Component,
        data: {
          title: 'Typography'
        }
      },
      {
        path: 'section6',
        component: Psec6Component,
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
export class PersonelRoutingModule { }

export const PersonelRoutes = [
  Psec1Component,
  Psec2Component,
  Psec3Component,
  Psec4Component,
  Psec5Component,
  Psec6Component
]
