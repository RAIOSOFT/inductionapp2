import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InductionVideoRoutingModule } from './induction-video-routing.module';
import { WelcomeVideoComponent } from './welcome-video/welcome-video.component';
import { SharedModule } from './../../shared/shared.module';

@NgModule({
  declarations: [WelcomeVideoComponent],
  imports: [
    CommonModule,
    InductionVideoRoutingModule,
    SharedModule
  ]
})
export class InductionVideoModule { }
