import { Component, OnInit } from '@angular/core';
import { InductionSec1 } from './../../shared/interface/indsec1';
import { UserService } from './../../services/user.service';
import { Starter } from './../../shared/interface/starter';
import { White, Mixed, AsianBritish, Black, Other } from './../../../assets/data/ethnicitys';

@Component({
  selector: 'app-printall',
  templateUrl: './printall.component.html',
  styleUrls: ['./printall.component.scss']
})
export class PrintallComponent implements OnInit {
  starter: Starter;
  newdate = { dob: null };
  subobj: any = {};
  userdocs = [];
  uid: string;
  ethnicityType: any;
  otherEthnicity: any;
  otherEthnicityLabel: any;
  opportunity: any;

  constructor(
    private userService: UserService
  ) {
    this.starter = new Starter();
    this.uid = this.userService.getUID();
  }

  ngOnInit() {
    this.userService.getUserByID()
      .then((obj: Starter) => {
        this.starter = obj;
        this.opportunity = this.starter.opportunityform;
        // console.log(this.starter)
        if (this.starter.ethnicity === 'White') {
          this.ethnicityType = White;
          this.otherEthnicityLabel = 'Any other white background, please state';
        }
        if (this.starter.ethnicity === 'Mixed/multiple ethnic groups') {
          this.ethnicityType = Mixed;
          this.otherEthnicityLabel = 'Any other mixed background, please state';
        }
        if (this.starter.ethnicity === 'Asian/Asian British') {
          this.ethnicityType = AsianBritish;
          this.otherEthnicityLabel = 'Any other Asian background, please write in';
        }
        if (this.starter.ethnicity === 'Black/ African/ Caribbean/ Black British') {
          this.ethnicityType = Black;
          this.otherEthnicityLabel = 'Any other Black/African/Caribbean background, please state';
        }
        if (this.starter.ethnicity === 'Other ethnic group') {
          this.ethnicityType = Other;
          this.otherEthnicityLabel = 'Any other ethnic group, please state';
        }
        if (this.starter.dob) { this.newdate.dob = new Date(this.starter.dob); }
        if (!this.starter.psec1filldt) {
          this.starter.psec1filldt = new Date().getTime();
        }
        if (this.starter.supervisor) { this.getSupervisor(this.starter.supervisor); }
        // this.starter = this.flattenObject(obj);
      });
    this.loaduserDocs()
  }


  flattenObject(obj: any): any {
    const result: any = { ...obj };

    for (const key in obj) {
      if (obj.hasOwnProperty(key) && typeof obj[key] === 'object' && !Array.isArray(obj[key]) && obj[key] !== null) {
        const nested = this.flattenObject(obj[key]);
        delete result[key]; // remove the nested object key
        Object.assign(result, nested); // merge the inner object keys into the top level
      }
    }

    return result;
  }

  getSupervisor(uid) {
    this.userService.getUserName(uid)
      .then((res: any) => {
        this.subobj.supervisor = res;
        if (this.starter.inductionBy) {
          this.inductionBY(this.starter.inductionBy);
        }
      });
  }


  inductionBY(uid) {
    this.userService.getUserName(uid)
      .then((res: any) => {
        this.subobj.indName = res;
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

  loaduserDocs() {
    this.userService.orderbyUid(this.uid)
      .then((data: any) => {
        this.userdocs = data;
        // console.log(data)
      }, err => console.error(err));
  }

  printPage() {
    window.print();
  }
}
