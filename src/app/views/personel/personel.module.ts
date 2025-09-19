import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PersonelRoutingModule, PersonelRoutes } from './personel-routing.module';
import { SharedModule } from './../../shared/shared.module';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ComponentsModule } from './../../components/components.module';
import { EqualopportunitiesV2Component } from './equalopportunities-v2/equalopportunities-v2.component';


@NgModule({
  declarations: [PersonelRoutes, EqualopportunitiesV2Component],
  imports: [
    CommonModule,
    ComponentsModule,
    PersonelRoutingModule,
    SharedModule,
    BsDatepickerModule.forRoot()
  ],
  exports: [
    EqualopportunitiesV2Component
  ]
})
export class PersonelModule { }
