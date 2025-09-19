import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InductionSec4 } from '../../../shared/interface/indsec4';
import { NgForm } from '@angular/forms';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { DataService } from './../../../services/data.service';
const STATUS = 'psec4';

@Component({
  selector: 'app-psec4',
  templateUrl: './psec4.component.html',
  styleUrls: ['./psec4.component.scss']
})
export class Psec4Component implements OnInit {

  starter: InductionSec4;
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private router: Router,
    private data: DataService
  ) {
    this.starter =  new InductionSec4();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionSec4) => {
      if (obj['employer'] === 'Employee') {
        this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      this.starter = obj;
      if (!this.starter.psec4filldt) {
        this.starter.psec4filldt = new Date().getTime();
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
      this.starter.psec4filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/personel/section5');
      }, err => console.log(err));
    }
  }

  printPage() {
    window.print();
  }
}
