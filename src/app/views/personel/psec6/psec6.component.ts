import { Component, OnInit } from '@angular/core';
import { InductionSec6 } from '../../../shared/interface/indsec6';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { NgForm } from '@angular/forms';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

const STATUS = 'psec6';

@Component({
  selector: 'app-psec6',
  templateUrl: './psec6.component.html',
  styleUrls: ['./psec6.component.scss']
})
export class Psec6Component implements OnInit {

  starter: InductionSec6;

  constructor(
    private userService: UserService,
    public utilityService: UtilityService,
    private data: DataService,
    private router: Router
  ) {
    this.starter = new InductionSec6();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
    .then((obj: InductionSec6) => {
      this.starter = obj;
      if (!this.starter.psec6filldt) {
        this.starter = new InductionSec6();
        this.starter.psec6filldt = new Date().getTime();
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
      this.starter.psec6filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
      .then(() => {
        this.userService.changeStatus(STATUS);
        this.utilityService.endSpinner();
        this.router.navigateByUrl('/p45form/section1');
      });
    }
  }

  // subhash code
  printPage() {
    window.print();
  }
}
