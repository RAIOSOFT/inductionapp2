import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { P46formRoutingModule } from './p46form-routing.module';
import { PformComponent } from './pform/pform.component';

import { SharedModule } from './../../shared/shared.module';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';


@NgModule({
  declarations: [PformComponent],
  imports: [
    CommonModule,
    P46formRoutingModule,
    SharedModule,
    BsDatepickerModule.forRoot()
  ]
})
export class P46formModule { }
