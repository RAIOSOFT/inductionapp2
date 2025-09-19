import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PipeModule } from './../../pipe/pipe.module';
import { TrainingdocRoutingModule } from './trainingdoc-routing.module';
import { TrainingsheetComponent } from './trainingsheet/trainingsheet.component';
import { SharedModule } from './../../shared/shared.module';
import { ModelTrainingdocComponent } from './model-trainingdoc/model-trainingdoc.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ModalModule } from 'ngx-bootstrap/modal';
import { AddDocumentComponent } from './add-document/add-document.component';

@NgModule({
  declarations: [TrainingsheetComponent, ModelTrainingdocComponent, AddDocumentComponent],
  imports: [
    CommonModule,
    TrainingdocRoutingModule,
    SharedModule,
    BsDatepickerModule.forRoot(),
    PipeModule.forRoot(),
    ModalModule.forRoot()
  ],
  entryComponents: [ModelTrainingdocComponent, AddDocumentComponent]
})
export class TrainingdocModule { }
