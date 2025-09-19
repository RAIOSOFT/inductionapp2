import { Component, OnInit } from '@angular/core';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { NgForm } from '@angular/forms';
import { Pform } from './../../../shared/interface/pform';
import { SignatureComponent } from './../../../shared/signature/signature.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { DataService } from './../../../services/data.service';
import { UploadimgComponent } from './../../../shared/uploadimg/uploadimg.component';
import { Router } from '@angular/router';

const STATUS = 'form46';

@Component({
  selector: 'app-pform',
  templateUrl: './pform.component.html',
  styleUrls: ['./pform.component.scss']
})
export class PformComponent implements OnInit {

  starter: Pform;
  modalRef: BsModalRef;
  extraValidate: boolean;
  newdate: any = {dob: null, emplystartdate: null };
  fullname: any;
  formname = 'P45 FORM';
  formrequired: any = false;
  constructor(
    private userService: UserService,
    public utilityService: UtilityService,
    public modalService: BsModalService,
    private router: Router,
    private data: DataService
  ) {
    this.starter = new Pform();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: Pform) => {
      if (obj['employer'] === 'Employee') {
        this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      this.starter = obj;
      if (this.starter.formstatus === 'No') {
        this.formname = 'P46 FORM';
      }
      if (this.starter.surname) {
        this.fullname = this.starter.displayName+ ' ' +this.starter.surname;
      } else {
        this.fullname = this.starter.displayName;
      }
      if (this.starter.dob) { this.newdate.dob = new Date(this.starter.dob); }
      if (this.starter.emplystartdate) { this.newdate.emplystartdate = new Date(this.starter.emplystartdate); }
      if (!this.starter.p46formDt) {
        this.starter.p46formDt = new Date().getTime();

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
      this.starter.dob = new Date(this.newdate.dob).getTime();
      this.starter.emplystartdate = new Date(this.newdate.emplystartdate).getTime();
      this.starter.p46formDt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/agreement/work');
      });
    }
  }

 checkValidate() {
    let isValid = false;
  if (this.starter.formstatus === 'No') {
    if (this.starter.employeStatment1 && this.starter.employeStatment2 && this.starter.employeStatment3
      || this.starter.pformSignUrl ) {
        isValid = true;
    }
  } else {
    isValid = true;
  }
    return isValid;
 }
 changeformstatus(status) {
  this.starter.formstatus = status;
  if (this.starter.formstatus === 'No') {
    this.formname = 'P46 FORM';
  }
 }
 onAddImage() {
  const initialState = {
    title : 'Upload Document',
    mode  : 'Induction',
    folder: 'induction'
  };
  // if (!obj['docUrl']) { obj['docUrl'] = []; }
  this.modalRef = this.modalService.show(
    UploadimgComponent, {
      animated: true,
      ignoreBackdropClick: true,
      initialState
    });
  this.modalRef.content.result
  .subscribe((result) => {
    if (result && result !== null) {
      this.starter.p46formDoc = result;
    }
  });
}

 changeStudentLoan(val) {
   this.starter.studentLoanNotfullyPaid = val;
   this.data.getPlan(val);
 }
 planSelector(val) {

 }
 onPdfSelect(url) {

  window.open(url.imguri, '_blank');

}
// onRemoveImg(dindex, imindex, val) {
//   if (window.confirm('Are you sure you want to remove doucment?')) {
//     if (val === 'id1') {
//       this.starter.idprocedure1[dindex].docUrl.splice(imindex, 1);
//     } else if (val === 'id2') {
//       this.starter.idprocedure2[dindex].docUrl.splice(imindex, 1);
//     }
//   }
// }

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
        this.starter.pformSignUrl  = result;
      });
   }

   fromdtChange(dt: Date , type: any) {
    const dob = dt;
     if (type === 'dob') {
      this.newdate.dob = dob;
     } else {
      this.newdate.emplystartdate = dt;
     }

  }

  // subhash code
  printPage() {
    window.print();
  }
}
