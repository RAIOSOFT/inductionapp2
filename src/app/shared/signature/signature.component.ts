import { Component, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { SignaturePad } from 'angular2-signaturepad/signature-pad';
import { UtilityService } from './../../services/utility.service';
import { UserService } from './../../services/user.service';
import { UploadService } from './../../services/upload.service';

@Component({
  selector: 'app-signature',
  templateUrl: './signature.component.html',
  styleUrls: ['./signature.component.scss']
})
export class SignatureComponent {

  public signaturePadOptions: Object = {
    'minWidth': 2,
    'canvasWidth': 260,
    'canvasHeight': 170
  };
  result: Subject<any> = new Subject<any>();
  isSignatureComplete = false;
  @ViewChild(SignaturePad, { static: true }) signaturePad: SignaturePad;
  public signatureImage: string;
  public isClosebtndisabled =  false;

  constructor(
    private uploadService: UploadService,
    public modalRef: BsModalRef,
    private bsModalService: BsModalService,
    public utilityService: UtilityService
  ) { }

  onSaveSignature() {
    this.utilityService.startSpinner();
    this.isClosebtndisabled = true;
    this.signatureImage = this.signaturePad.toDataURL();
    this.uploadService.uploadUserSignature(this.signatureImage)
    .then((url) => {
      this.utilityService.endSpinner();
      this.result.next(url);
      this.modalRef.hide();
    }).catch((err) => {
      alert(err);
    });
  }

  drawStart() {
    // will be notified of szimek/signature_pad's onBegin event
    // console.log('begin drawing');
  }

  drawComplete() {
    // will be notified of szimek/signature_pad's onEnd event
    // console.log(this.signaturePad.toDataURL());
    this.isSignatureComplete = true;
  }

  onRemoveSign() {
    this.signaturePad.clear();
    this.isSignatureComplete = false;
  }

  modalHide() {
    this.result.next(null);
    this.modalRef.hide();
  }
}
