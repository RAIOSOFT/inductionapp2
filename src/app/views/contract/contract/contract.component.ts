import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UtilityService } from './../../../services/utility.service';
import { NgForm } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { UserService } from './../../../services/user.service';
import { InductionSec1 } from './../../../shared/interface/indsec1';
import { SignatureComponent } from '../../../shared/signature/signature.component';
import { Router } from '@angular/router';

const STATUS = 'contractfile';

@Component({
  selector: 'app-contract',
  templateUrl: './contract.component.html',
  styleUrls: ['./contract.component.scss']
})
export class ContractComponent implements OnInit {
  starter: InductionSec1;
  formrequired: any = false;
  extraValidate: boolean;
  modalRef: BsModalRef;
  constructor(
    private userService: UserService,
    public utilityService: UtilityService,
    public modalService: BsModalService,
    private router: Router,
  ) {
    this.starter = new InductionSec1();
  }

  ngOnInit() {
    this.userService.getUserByID()
      .then((obj: InductionSec1) => {
        this.starter = obj;
        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        // console.log(this.starter, 'check');
      });
  }

  // getFileName(url) {
  //   const filename = url.split('/').pop().split('%2F').pop().split('?')[0];

  //   return filename;
  // }
  refinedName(name: string) {
    if (name.includes('%20')) {
      name = name.split('%20').join(' ')
    }
    return name;
  }
  getFileName(url) {
    // const filename = url.split('/').pop().split('%2F').pop().split('?')[0];
    // return filename;
    const filename = url.split('/').pop().split('%2F').pop().split('_').pop().split('?')[0];
    return this.refinedName(filename);
  }
  onPdfSelect(url) {
    window.open(url, '_blank');
  }
  onSignPad() {
    const initialState = { val: 'inductionSign' };
    this.modalRef = this.modalService.show(
      SignatureComponent, {
      animated: true,
      keyboard: false,
      ignoreBackdropClick: true,
      initialState
    });
    this.modalRef.content.result
      .subscribe(result => {
        this.starter.contractSignUrl = result;
        this.starter.contractSignUrldate = new Date().getTime();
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
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/inductionvideo');
        }, err => console.log(err));
    }
  }
  checkValidate() {
    let isValid = false;
    if (this.starter.contractSignUrl) {
      isValid = true;
    }
    if (this.formrequired === false) {
      isValid = true;
    }
    return isValid;
  }
  printPage() {
    window.print();
  }
}
