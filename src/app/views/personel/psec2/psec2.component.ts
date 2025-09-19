import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';
import { InductionSec2 } from './../../../shared/interface/indsec2';

const STATUS = 'psec2';

@Component({
  selector: 'app-psec2',
  templateUrl: './psec2.component.html',
  styleUrls: ['./psec2.component.scss']
})
export class Psec2Component implements OnInit {

  starter: InductionSec2;
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private router: Router,
    private data: DataService
  ) {
    this.starter = new InductionSec2();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionSec2) => {
      if (obj['employer'] === 'Employee') {
        this.formrequired = true;
      } else {
        this.formrequired = false;
      }
      this.starter = obj;
      if (!this.starter.psec2filldt) {
        this.starter = new InductionSec2();
        this.starter.psec2filldt = new Date().getTime();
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
      this.starter.psec2filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/personel/section3');
      });
    }
  }

  printPage() {
    window.print();
  }
}
