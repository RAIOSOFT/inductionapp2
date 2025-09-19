import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HealthformRoutingModule } from './healthform-routing.module';
import { FitnessComponent } from './fitness/fitness.component';
import { SharedModule } from './../../shared/shared.module';
import { FitnessV2Component } from './fitness-v2/fitness-v2.component';


@NgModule({
  declarations: [FitnessComponent, FitnessV2Component],
  imports: [
    CommonModule,
    HealthformRoutingModule,
    SharedModule
  ]
})
export class HealthformModule { }
