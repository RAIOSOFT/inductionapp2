import { Component, OnInit } from '@angular/core';
import { HealthMonitoring } from '../../../shared/interface/healthMonitoring';
import { UserService } from './../../../services/user.service';
import { UtilityService } from './../../../services/utility.service';
import { NgForm } from '@angular/forms';
import { MedicalQtn, NewMedicalQtn } from './../../../../assets/data/medicalarr';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

const STATUS = 'health';

@Component({
  selector: 'app-fitness',
  templateUrl: './fitness.component.html',
  styleUrls: ['./fitness.component.scss']
})
export class FitnessComponent implements OnInit {

  starter: HealthMonitoring;
  formrequired: any = false;
  newfitnessform: boolean = false;
  loading: boolean = true;

  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private router: Router,
    private data: DataService,
  ) {
    this.starter = new HealthMonitoring();
    // this.starter.medicalConditions = MedicalQtn;
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
      .then((obj: HealthMonitoring) => {
        console.log('obj', obj);
        if (obj['cdate'] && (obj['cdate'] >= 1752304375000 || !obj['healthDt'])) {   // from  July 12, 2025
          this.newfitnessform = true;
        }

        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        this.starter = obj;
        if (!this.starter.healthDt) {
          this.starter = new HealthMonitoring();
          if (this.newfitnessform) {
            this.starter.medicalConditions = NewMedicalQtn;
          } else {
            this.starter.medicalConditions = MedicalQtn;
          }
          this.starter.healthDt = new Date().getTime();
        }
        this.loading = false;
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
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
        .then(() => {
          this.starter.healthDt = new Date().getTime();
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/criminalconviction/section1');
        });
    }
  }

  // subhash code
  printPage() {
    window.print();
  }
}
