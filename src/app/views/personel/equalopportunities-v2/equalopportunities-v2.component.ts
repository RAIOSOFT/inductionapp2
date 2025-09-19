import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AsianBritish, Black, Mixed, Other, White } from '../../../../assets/data/ethnicitys';
import { DataService } from '../../../services/data.service';
import { UserService } from '../../../services/user.service';
import { UtilityService } from '../../../services/utility.service';
import { Equailopportunity } from '../../../shared/interface/equaloppertunity';

const STATUS = 'psec5';
@Component({
  selector: 'app-equalopportunities-v2',
  templateUrl: './equalopportunities-v2.component.html',
  styleUrls: ['./equalopportunities-v2.component.scss']
})
export class EqualopportunitiesV2Component implements OnInit {

  starter: Equailopportunity;
  ethnicityType: any;
  otherEthnicity: any;
  otherEthnicityLabel: any;
  formrequired: any = false;
  inductiondata: any;
  selectedOptions: any[] = [];
  disabilities = [
    { id: 1, title: 'Blind or sight impairment uncorrected by glassess' },
    { id: 2, title: 'Deaf of hearing impairment' },
    { id: 3, title: 'Long-standing illness or health condition (such as cancer, HIV, diabetes, chronic heart disease or epilepsy)' },
    { id: 4, title: 'Mental health condition (such as depression or anxiety)' },
    { id: 5, title: 'A physical impairment, or mobility issues' },
    { id: 6, title: 'A social/communication impairment (such as Autism)' },
    { id: 7, title: 'A specific learning difficulty (Such as dyslexia, dyspraxia, or AD(H)D)' },
    { id: 8, title: 'Two or more disabilities, impairments or conditions' },
    { id: 9, title: 'Other type of disability, impairment or condition' },
    { id: 10, title: 'Prefer not to say' }
  ];

  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    private data: DataService,
    private router: Router,
  ) {
    this.starter = new Equailopportunity();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
      .then((obj: any) => {
        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        this.inductiondata = obj;
        console.log(this.inductiondata)
        if (obj.opportunityform) {
          console.log(obj.opportunityform)
          this.starter = this.inductiondata.opportunityform;
          console.log(this.starter)
          this.selectedOptions = this.starter.selectdisability;
        }

        // if (!this.starter.fildate) {
        //   this.starter = new Equailopportunity();
        //   this.starter.fildate = new Date().getTime();
        // }
      });
  }

  disabilitychange(event: any) {
    console.log(event);
    if (event !== 'Yes') {
      this.selectedOptions = [];
      this.starter.selectdisability = [];
      this.starter.otherdisability = '';
    }
  }

  onCheckboxChange(event: any, option: number) {
    if (!this.starter.selectdisability) {
      this.starter.selectdisability = []; // Initialize if undefined
    }
    if (event.target.checked) {
      this.selectedOptions.push(option); // Add to array if checked
      this.starter.selectdisability = this.selectedOptions;
    } else {
      this.selectedOptions = this.selectedOptions.filter(ele => ele !== option); // Remove if unchecked
      this.starter.selectdisability = this.selectedOptions;
    }
    if (!this.starter.selectdisability.includes('Other type of disability, impairment or condition')) {
      this.starter.otherdisability = '';
    }
  }


  onSave(form: NgForm) {
    form.form.updateValueAndValidity();
    if (form.form.invalid) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      return;
    }
    else if (this.starter.disability === 'Yes' && (!this.starter.selectdisability || this.starter.selectdisability.length === 0)) {
      window.alert('Please complete all the required answers');
      return;
    } else {
      this.starter.fildate = new Date().getTime();
      this.utilityService.startSpinner();
      this.inductiondata.opportunityform = this.toJSON(this.starter);
      this.userService.addData(this.inductiondata)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/personel/section6');
        });
    }
  }

  // subhash code
  toJSON(proto) {
    let jsoned = {};
    let toConvert = proto || this;
    Object.getOwnPropertyNames(toConvert).forEach((prop) => {
      const val = toConvert[prop];
      // don't include those
      if (prop === 'toJSON' || prop === 'constructor') {
        return;
      }
      if (typeof val === 'function') {
        jsoned[prop] = val.bind(jsoned);
        return;
      }
      jsoned[prop] = val;
    });

    const inherited = Object.getPrototypeOf(toConvert);
    if (inherited !== null) {
      Object.keys(this.toJSON(inherited)).forEach(key => {
        if (!!jsoned[key] || key === 'constructor' || key === 'toJSON')
          return;
        if (typeof inherited[key] === 'function') {
          jsoned[key] = inherited[key].bind(jsoned);
          return;
        }
        jsoned[key] = inherited[key];
      });
    }
    return jsoned;
  }
  onChangeEthnicity(val) {



  }

  printPage() {
    window.print();
  }
}
