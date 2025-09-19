import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from './../../shared/shared.module';

import { DrugsRoutingModule } from './drugs-routing.module';
import { DrugformComponent } from './drugform/drugform.component';
import { PipeModule } from './../../pipe/pipe.module';


@NgModule({
  declarations: [DrugformComponent],
  imports: [
    CommonModule,
    DrugsRoutingModule,
    SharedModule,
    PipeModule.forRoot(),
  ]
})
export class DrugsModule { }
