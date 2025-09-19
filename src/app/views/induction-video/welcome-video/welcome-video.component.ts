import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { UserService } from './../../../services/user.service';
import { UtilityService } from './../../../services/utility.service';
import { InductionVideo } from './../../../shared/interface/inducvideo';
import { DataService } from './../../../services/data.service';
import { SignatureComponent } from './../../../shared/signature/signature.component';

const STATUS = 'inductionvideo';

@Component({
  selector: 'app-welcome-video',
  templateUrl: './welcome-video.component.html',
  styleUrls: ['./welcome-video.component.scss']
})
export class WelcomeVideoComponent implements OnInit {

  videoUrl: any;
  extraValidate: boolean;
  inductionVideo: InductionVideo;
  url: any;
  modalRef: BsModalRef;
  video1 = 'https://www.youtube.com/embed/zRlS0MZrodQ';
  formrequired: any = false;
  constructor(
    private sanitizer: DomSanitizer,
    public utilityService: UtilityService,
    private userService: UserService,
    private data: DataService,
    public modalService: BsModalService,
    private router: Router
  ) {
    this.inductionVideo = new InductionVideo();
  }

  ngOnInit() {
    this.data.getUrl(this.router.url);
    this.data.videodata.subscribe(message => {
      this.url = message;
      if (this.url === '') {
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.video1);
      } else {
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.url.url);
      }
    });
    this.dataFromServer();
  }


  onSave(form: NgForm) {
    form.form.updateValueAndValidity();
    if (form.form.invalid || !this.checkValidate()) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      this.extraValidate = false;
      return;
    } else {
      this.utilityService.startSpinner();
      this.userService.addData(this.inductionVideo)
        .then(() => {
          this.userService.changeStatus(STATUS);
          this.utilityService.endSpinner();
        }, err => console.log(err));
      //   setTimeout(() => {
      //     window.location.reload();
      // }, 5000);
    }
  }
  onSignPad() {
    const initialState = { val: 'inductionSign' };
    this.modalRef = this.modalService.show(
      SignatureComponent, {
      animated: true,
      keyboard: false,
      ignoreBackdropClick: true,
      initialState
    });
    this.modalRef.content.result
      .subscribe(result => {
        this.inductionVideo.videoSignUrl = result;
      });
  }
  checkValidate() {
    let isValid = false;
    if (this.inductionVideo.videoSignUrl) {
      isValid = true;
    }
    if (this.formrequired === false) {
      isValid = true;
    }
    return isValid;
  }
  // getDataLocally() {
  //   if (this.userService.inductiondata) {
  //     this.inductionVideo = this.userService.inductiondata;
  //   } else {
  //     this.dataFromServer();
  //   }
  // }

  dataFromServer() {
    this.userService.getUserByID()
      .then((obj: InductionVideo) => {
        if (obj['employer'] === 'Employee') {
          this.formrequired = true;
        } else {
          this.formrequired = false;
        }
        this.inductionVideo = obj;
      });
  }

}
