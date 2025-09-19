import { Component, OnInit } from '@angular/core';
import { InductionSec3 } from '../../../shared/interface/indsec3';
import { NgForm } from '@angular/forms';
import { UtilityService } from './../../../services/utility.service';
import { UserService } from './../../../services/user.service';
import { UploadimgComponent } from './../../../shared/uploadimg/uploadimg.component';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal/bs-modal-ref.service';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

const STATUS = 'psec3';

@Component({
  selector: 'app-psec3',
  templateUrl: './psec3.component.html',
  styleUrls: ['./psec3.component.scss']
})
export class Psec3Component implements OnInit {

  modalRef: BsModalRef;
  starter: InductionSec3;
  extraValid: boolean;
  isOneValidate: boolean;
  isTwoValidate: boolean;
  formrequired: any = false;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    public modalService: BsModalService,
    private data: DataService,
    private router: Router
  ) {
    this.starter = new InductionSec3();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.userService.getUserByID()
      .then((obj: InductionSec3) => {
        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        this.starter = obj;
        // this.starter.idprocedure1[1].qtn = 'National Passport/ID EEA';
        if (!this.starter.idprocedure1) {
          this.starter = new InductionSec3();
          this.starter.nationality = 'British';
          this.starter.psec3filldt = new Date().getTime();
        }
      });
  }

  onSave(form: NgForm) {
    form.form.updateValueAndValidity();
    if (form.form.invalid || (!this.checkAnyOneIds() && !this.checkAnyTwoIds())) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      this.extraValid = false;
      alert("Please Fill all the options and Save")
      return;
    } else {

      for (let i = 0; i < this.starter.idprocedure1.length; i++) {
        if (!this.starter.idprocedure1[i].option) {
          this.starter.idprocedure1[i].option = 'No';
        }
      }
      const arr2 = [];
      for (let k = 0; k < this.starter.idprocedure2.length; k++) {
        if (!this.starter.idprocedure2[k].option) {
          this.starter.idprocedure2[k].option = 'No';
        }
      }
      this.starter.psec3filldt = new Date().getTime();
      this.utilityService.startSpinner();
      this.userService.addData(this.starter)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
          this.router.navigateByUrl('/personel/section4');
        });
    }
  }

  onAddImage(obj) {
    const initialState = {
      title: 'Upload Document',
      mode: 'Induction',
      folder: 'induction'
    };
    if (!obj['docUrl']) { obj['docUrl'] = []; }
    this.modalRef = this.modalService.show(
      UploadimgComponent, {
      animated: true,
      ignoreBackdropClick: true,
      initialState
    });
    this.modalRef.content.result
      .subscribe((result) => {
        if (result && result !== null) {
          obj['docUrl'].push(result['imguri']);
        }
        sessionStorage.setItem('docCheck', 'yes');
      });
  }

  checkAnyOneIds() {
    let isValidate = false;
    for (let i = 0; i < this.starter.idprocedure1.length; i++) {
      if (this.starter.idprocedure1[i].option === 'Yes') {
        isValidate = true;
      }
    }
    if (this.formrequired === false) {
      isValidate = true;
    }
    return isValidate;
  }

  checkAnyTwoIds() {
    let isValidate = false;
    const arr = [];
    for (let i = 0; i < this.starter.idprocedure2.length; i++) {
      if (this.starter.idprocedure2[i].option === 'Yes') {
        arr.push(this.starter.idprocedure2[i].option);
      }
    }
    if (arr.length >= 2) {
      isValidate = true;
    }
    if (this.formrequired === false) {
      isValidate = true;
    }
    return isValidate;
  }

  onRemoveImg(dindex, imindex, val) {
    if (window.confirm('Are you sure you want to remove doucment?')) {
      if (val === 'id1') {
        this.starter.idprocedure1[dindex].docUrl.splice(imindex, 1);
      } else if (val === 'id2') {
        this.starter.idprocedure2[dindex].docUrl.splice(imindex, 1);
      }
    }
  }

  onPdfSelect(url) {
    window.open(url, '_blank');
  }
  printPage() {
    window.print();
  }

}
