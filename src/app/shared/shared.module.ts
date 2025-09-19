import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { UploadimgComponent } from './uploadimg/uploadimg.component';
import { SignaturePadModule } from 'angular2-signaturepad';
import { SignatureComponent } from './signature/signature.component';

@NgModule({
  declarations: [UploadimgComponent, SignatureComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SignaturePadModule,
    ModalModule.forRoot(),
  ],
  exports: [
    FormsModule,
    ReactiveFormsModule,
    SignaturePadModule
  ],
  entryComponents: [UploadimgComponent, SignatureComponent]
})
export class SharedModule { }
