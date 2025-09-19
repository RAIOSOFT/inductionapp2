import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

import { InductionSec5 } from '../../../shared/interface/indsec5';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { DataService } from './../../../services/data.service';
import { White, Mixed, AsianBritish, Black, Other } from './../../../../assets/data/ethnicitys';


const STATUS = 'psec5';

@Component({
  selector: 'app-psec5',
  templateUrl: './psec5.component.html',
  styleUrls: ['./psec5.component.scss']
})
export class Psec5Component implements OnInit {

  newoppertunityform : any = true;
  starter: InductionSec5;
  ethnicityType: any;
  otherEthnicity: any;
  otherEthnicityLabel: any;
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private data: DataService,
    private router: Router
  ) {
    this.starter = new InductionSec5();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionSec5) => {
      // if(obj['cdate']) {
      //   if(obj['cdate'] <= 1668184015787) {
      //     this.newoppertunityform = true;
      //   }
      // }
      this.newoppertunityform = true
      if (obj['employer'] === 'Employee') {
        this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      this.starter = obj;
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

      if (!this.starter.psec5filldt) {
        this.starter = new InductionSec5();
        this.starter.psec5filldt = new Date().getTime();
      }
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
      this.starter.psec5filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/personel/section6');
      });
    }
  }

  // subhash code

  onChangeEthnicity(val) {

    this.starter.ethnicityDetail = '';
   if (val === 'White') {
       this.ethnicityType = White;
   }
   if (val === 'Mixed/multiple ethnic groups') {
    this.ethnicityType = Mixed;
   }
   if (val === 'Asian/Asian British') {
    this.ethnicityType = AsianBritish;
   }
   if (val === 'Black/ African/ Caribbean/ Black British') {
    this.ethnicityType = Black;
   }
   if (val === 'Other ethnic group') {
    this.ethnicityType = Other;
   }

  }
  onChangeOtherEthnicity(val) {
    if (this.starter.ethnicity === 'White') {
      this.otherEthnicityLabel = 'Any other white background, please state';
  }
  if (this.starter.ethnicity === 'Mixed/multiple ethnic groups') {

      this.otherEthnicityLabel = 'Any other mixed background, please state';
  }
  if (this.starter.ethnicity === 'Asian/Asian British') {

     this.otherEthnicityLabel = 'Any other Asian background, please write in';
  }
  if (this.starter.ethnicity === 'Black/ African/ Caribbean/ Black British') {

      this.otherEthnicityLabel = 'Any other Black/African/Caribbean background, please state';
  }
  if (this.starter.ethnicity === 'Other ethnic group') {

      this.otherEthnicityLabel = 'Any other ethnic group, please state';
  }
  }
  printPage() {
    window.print();
  }
}
