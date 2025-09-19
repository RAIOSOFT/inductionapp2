import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CriminalRoutingModule } from './criminal-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { CriminalFormComponent } from './criminal-form/criminal-form.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';


@NgModule({
  declarations: [CriminalFormComponent],
  imports: [
    CommonModule,
    CriminalRoutingModule,
    SharedModule,
    BsDatepickerModule.forRoot(),  // ✅ Add this
    // BrowserAnimationsModule 
  ]
})
export class CriminalModule { }
