import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CriminalConviction } from '../../../shared/interface/criminal-form';
import { UtilityService } from '../../../services/utility.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { SignatureComponent } from '../../../shared/signature/signature.component';
import { UserService } from '../../../services/user.service';
import { Router } from '@angular/router';
import { DataService } from '../../../services/data.service';
import * as moment from 'moment';

const STATUS = 'criminal';

@Component({
  selector: 'app-criminal-form',
  templateUrl: './criminal-form.component.html',
  styleUrls: ['./criminal-form.component.scss']
})
export class CriminalFormComponent implements OnInit {
  starter: CriminalConviction;
  formrequired: any = false;
  modalRef: BsModalRef;
  inductiondata: any;

  constructor(
    public utilityService: UtilityService,
    public modalService: BsModalService,
    private userService: UserService,
    private router: Router,
    private data: DataService,
  ) {
    this.starter = new CriminalConviction();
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
        if (obj.criminalform) {
          console.log(obj.criminalform)
          this.starter = this.inductiondata.criminalform;
          console.log(this.starter);
          this.starter.offences = this.starter.offences.map(offence => {
            let dateObj: Date;
            dateObj = new Date(offence.timestamp); // timestamp -> Date
            // console.log(dateObj);
            return {
              ...offence,
              date: dateObj
            };
          });
        }

      });
  }

  onConvictionChange(value: string) {
    this.starter.hasConvictions = value;
    if (value === 'Yes') {
      this.starter.offences = [{ nature: '', date: '', timestamp: 0 }];
    } else {
      this.starter.offences = [];
    }
  }

  addOffence() {
    this.starter.offences.push({ nature: '', date: '', timestamp: 0 });
  }

  removeOffence(index: number) {
    this.starter.offences.splice(index, 1);
  }

  onSave(form: NgForm) {

    // form.form.updateValueAndValidity();
    // if (form.form.invalid) {
    //   Object.keys(form.form.controls).forEach(key => {
    //     form.form.get(key).markAsDirty();
    //   });
    //   return;
    const isInvalid = this.starter.offences.some(offence =>
      !offence.nature || !offence.date
    );

    if (!this.starter.applicantName || this.starter.applicantName.trim() === '') {
      alert('please fill the Applicant name');
      return;
    } else if (!this.starter.position || this.starter.position.trim() === '') {
      alert('please fill the position');
      return;
    } else if (!this.starter.hasConvictions) {
      alert('please fill all the required questions');
      return;
    }
    else if (isInvalid) {
      alert('Please fill in all Nature of Offence and Date of Conviction fields.');
      return;
    }
    else if (!this.starter.signUrl) {
      alert('please sign the form!!');
      return;
    }
    else {
      console.log(this.starter);
      this.starter.fildate = new Date().getTime();
      this.utilityService.startSpinner();
      this.inductiondata.criminalform = this.toJSON(this.starter);
      this.userService.addData(this.inductiondata)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/traininganalysis/section1');
        });
    }
  }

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

  onSignPad() {
    const initialState = { val: 'criminalformSign' };
    this.modalRef = this.modalService.show(
      SignatureComponent, {
      animated: true,
      keyboard: false,
      ignoreBackdropClick: true,
      initialState
    });
    this.modalRef.content.result
      .subscribe(result => {
        console.log(result);
        this.starter.signUrl = result;
        this.starter.signedDt = new Date().getTime();
      });
  }

  convertToTimestamp(index: number) {
    const selectedDate: any = this.starter.offences[index].date;
    if (selectedDate instanceof Date) {
      this.starter.offences[index].timestamp = selectedDate.getTime(); // save as timestamp (ms)
      console.log(selectedDate);
    }
  }

  printPage() {
    window.print();
  }
}
