import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';
import { InductionSec1 } from './../../../shared/interface/indsec1';

//STAGING CHANGING LIVING
// const INDUCTION = 'UysQoGtqs3Zo7X2D74vQHcfsdvq1'; // live
const INDUCTION = 'lhtK8AvWlYQ9HM886R7kFgsfIGE2'; // staging
const STATUS = 'psec1';

@Component({
  selector: 'app-psec1',
  templateUrl: './psec1.component.html',
  styleUrls: ['./psec1.component.scss']
})
export class Psec1Component implements OnInit {

  starter: InductionSec1;
  newdate = { dob: null};
  subobj: any = { };
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private data: DataService,
    private router: Router
  ) {
    this.starter = new InductionSec1();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionSec1) => {
      this.starter = obj;
      if (this.starter.employer === 'Employee') {
          this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      if (this.starter.dob) { this.newdate.dob = new Date(this.starter.dob); }
      if (!this.starter.psec1filldt) {
        this.starter.psec1filldt = new Date().getTime();
      }
      if (this.starter.supervisor) {
         this.getSupervisor(this.starter.supervisor); }
    });
  }

  getEmployer(val) {
    let text: string;
    if (val === 'Employee') {
      text = 'MH Employee';
    } else if (val === 'Subcontract') {
      text = `Subcontractor/others, ( ${this.starter.contractorname} )`;
    }
    return text;
  }

  getSupervisor(uid) {
    this.userService.getUserName(uid)
    .then((res: any) => {
      this.subobj.supervisor = res;
      if (this.starter.inductionBy) {
        this.inductionBY(this.starter.inductionBy);
      } else {
       this.getCustomData();
      }
    });
  }

  getCustomData() {
    this.inductionBY(INDUCTION);
    this.getEmployer(this.starter.employer);
  }

  inductionBY(uid) {
    this.userService.getUserName(uid)
    .then((res: any) => {
      this.subobj.indName = res;
    });
  }

  onSave(form: NgForm) {
    form.form.updateValueAndValidity();
    if (form.form.invalid) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      return;
    } else {
      this.starter.dob = new Date(this.newdate.dob).getTime();
      this.starter.psec1filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        sessionStorage.setItem('navname', 'PERSONAL DETAILS FORM (Section2)');
        this.router.navigateByUrl('/personel/section2');
      });

    }
  }

  fromdtChange(dt: Date) {
    if (this.starter.dob) {
      const dob = dt;
      this.newdate.dob = dob;
    }
  }

  // subash code

  printPage() {
    window.print();

  }
}
