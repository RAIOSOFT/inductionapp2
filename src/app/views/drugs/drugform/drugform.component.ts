import { Component, OnInit, TemplateRef } from '@angular/core';
import { DrugForm } from './../../../shared/interface/drugform';
import { UserService } from './../../../services/user.service';
import { UtilityService } from './../../../services/utility.service';
import { NgForm } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { SignatureComponent } from './../../../shared/signature/signature.component';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';
import { UsermodelComponent } from './../../../components/usermodel/usermodel.component';
// import { AuthService } from './../../../auth/auth.service';
// import { Location } from '@angular/common';

const STATUS = 'drugs';

@Component({
  selector: 'app-drugform',
  templateUrl: './drugform.component.html',
  styleUrls: ['./drugform.component.scss']
})
export class DrugformComponent implements OnInit {

  starter: DrugForm;
  modalRef: BsModalRef;
  extraValidate: boolean;
  items = [];
  fullname: any;
  constructor(
    private userService: UserService,
    public utilityService: UtilityService,
    public modalService: BsModalService,
    private router: Router,
    private data: DataService,
    // private authSrvc: AuthService,
    // private location: Location
  ) {
    this.starter = new DrugForm();
    // this.authSrvc.fetchRole(this.userService.getUID());
    // this.authSrvc.isAdmin$.subscribe((status) => {
    //   if (!status) {
    //     this.location.back();
    //   }
    // });
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
      .then((obj: DrugForm) => {
        this.starter = obj;
        if (this.starter.surname) {
          this.fullname = this.starter.displayName + ' ' + this.starter.surname;
        } else {
          this.fullname = this.starter.displayName;
        }
        if (!this.starter.drugTestDt) {
          this.starter.drugTestDt = new Date().getTime();
          this.starter.purposeofTest = 'Induction';
        }
      });
    this.userService.changeStatus(STATUS);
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
      this.starter.drugTestDt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/contractfile/section1');
        });
    }
  }


  checkValidate() {

    let isValid = false;
    if (this.starter.testResult === 'Yes') {
      if (this.starter.employeeSignUrl && this.starter.alcoholTestCarriedSignUrl && this.starter.alcoholTestCarriedBy) {
        isValid = true;
      }
    } else {
      isValid = true;
    }
    return isValid;
  }
  changeTestResult(val) {
    this.starter.testResult = val;
  }
  onSignPad(title) {
    const initialState = { val: 'inductionSign' };
    this.modalRef = this.modalService.show(
      SignatureComponent, {
      animated: true,
      keyboard: false,
      ignoreBackdropClick: true,
      initialState
    });
    this.modalRef.content.result.subscribe((result) => {
      if (title === 'testby') {
        this.starter.alcoholTestCarriedSignUrl = result;
      } else if (title === 'emp') { this.starter.employeeSignUrl = result; }
    });
  }

  // subhash code
  printPage() {
    window.print();
  }
  presentModal() {
    const initialState = { val: 'Training' };
    this.modalRef = this.modalService.show(UsermodelComponent,
      { animated: true, ignoreBackdropClick: true, initialState });
    this.modalRef.content.result.subscribe((result) => {
      this.starter.alcoholTestCarriedBy = result.val.displayName;
      this.starter.alcoholTestCarriedByid = result.val.uid;
    });
  }
  // userModel(template: TemplateRef<any>) {
  //   this.modalRef = this.modalService.show(
  //   template, {
  //     animated: true,
  //     ignoreBackdropClick: true,
  //     class: 'user-search-modal'
  //   });
  // }

  // async onChangeWord(e) {
  //   this.items = [];
  //   const searchWord = e;
  //   if (!searchWord || searchWord.length < 2) {
  //     this.items = [];
  //     return;
  //   } else {
  //     this.userService.userList(searchWord)
  //     .subscribe((list) => {
  //       this.items =  list;
  //     });
  //   }
  // }
}
