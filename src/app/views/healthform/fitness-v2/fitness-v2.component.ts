import { Component, OnInit } from '@angular/core';
import { NewHealthMonitoring } from '../../../shared/interface/healthMonitoring';
import { UserService } from './../../../services/user.service';
import { UtilityService } from './../../../services/utility.service';
import { NgForm } from '@angular/forms';
import { NewMedicalQtn } from './../../../../assets/data/medicalarr';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

const STATUS = 'health';


@Component({
  selector: 'app-fitness-v2',
  templateUrl: './fitness-v2.component.html',
  styleUrls: ['./fitness-v2.component.scss']
})
export class FitnessV2Component implements OnInit {

  starter: NewHealthMonitoring;
  formrequired: any = false;

  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private router: Router,
    private data: DataService,
  ) {
    this.starter = new NewHealthMonitoring();
    // this.starter.medicalConditions = MedicalQtn;
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
      .then((obj: NewHealthMonitoring) => {
        console.log('obj', obj);

        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        this.starter = obj;
        if (!this.starter.healthDt) {
          this.starter = new NewHealthMonitoring();
          this.starter.medicalConditions = NewMedicalQtn;
          this.starter.healthDt = new Date().getTime();
          this.starter.isNewHealthQuestion = 'fitnessV2';
        }
      });
  }

  onSave(form: NgForm) {

    const conditions = this.starter.medicalConditions;

    // Check if any question up to qnum 13 has answer 'Yes'
    const hasYesBeforeQ15 = conditions.some(m => (m.id || m.id <= 32) && m.option === 'Yes');

    // Find question 15 (which must be filled if above is true)
    const question15 = conditions.find(m => m.qnum === 15);

    if (hasYesBeforeQ15 && (!question15.subanswer || question15.subanswer.trim() === '')) {
      alert('Please fill out the details in4 question 15 because you answered "Yes" to an earlier medical question.');
      return;
    }

    let isValid = true;

    for (let medical of this.starter.medicalConditions) {
      if (
        medical.option === 'Yes' &&
        medical.issubanswer &&
        (!medical.subanswer || medical.subanswer.trim() === '')
      ) {
        alert(`Please fill out the details for: "${medical.qtext}"`);
        isValid = false;
        break; // stop at the first invalid item
      }
    }

    if (isValid) {
      // proceed with actual submit logic
      console.log('Form is valid. Proceeding...');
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

  }

  // subhash code
  printPage() {
    window.print();
  }
}

