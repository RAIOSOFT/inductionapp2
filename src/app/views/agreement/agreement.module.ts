import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgreementRoutingModule } from './agreement-routing.module';
import { WorkingagreementComponent } from './workingagreement/workingagreement.component';
import { SharedModule } from './../../shared/shared.module';

@NgModule({
  declarations: [WorkingagreementComponent],
  imports: [
    CommonModule,
    AgreementRoutingModule,
    SharedModule
  ]
})
export class AgreementModule { }
