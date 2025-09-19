import { Component, OnInit } from '@angular/core';
import { InductionAgreement } from '../../../shared/interface/indAgreement';
import { UserService } from './../../../services/user.service';
import { UtilityService } from './../../../services/utility.service';
import { NgForm } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { SignatureComponent } from './../../../shared/signature/signature.component';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

const STATUS = 'agreement';

@Component({
  selector: 'app-workingagreement',
  templateUrl: './workingagreement.component.html',
  styleUrls: ['./workingagreement.component.scss']
})
export class WorkingagreementComponent implements OnInit {

  starter: InductionAgreement;
  modalRef: BsModalRef;
  extraValidate: boolean;
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    public modalService: BsModalService,
    private data: DataService,
    private router: Router
  ) {
    this.starter = new InductionAgreement();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionAgreement) => {
      if (obj['employer'] === 'Employee') {
        this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      this.starter = obj;
      if (!this.starter.agreementDt) {
        this.starter = new InductionAgreement();
        this.starter.agreementDt = new Date().getTime();
      }
    });
  }

  onSave(form: NgForm) {
    form.form.updateValueAndValidity();
    if (form.form.invalid || !this.checkValidate()) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      this.extraValidate = false;
      return;
    } else {
      this.starter.agreementDt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/health/section1');
      });
    }
  }

  checkValidate() {
    let isValid = false;
    if (this.starter.agreeSignUrl) {
        isValid = true;
    }
    if (this.formrequired === false) {
      isValid = true;
    }
    return isValid;
  }

  onSignPad() {
    const initialState = { val: 'inductionSign'};
    this.modalRef = this.modalService.show(
      SignatureComponent, {
        animated: true,
        keyboard: false,
        ignoreBackdropClick: true,
        initialState
      });
    this.modalRef.content.result
    .subscribe(result => {
      this.starter.agreeSignUrl = result;
    });
  }

// subhash code

  printPage() {
    window.print();
  }
}
