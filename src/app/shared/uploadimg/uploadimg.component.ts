import { Component, OnInit } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { Upload } from './../interface/upload';
import { DomSanitizer } from '@angular/platform-browser';
import { UploadService } from './../../services/upload.service';

@Component({
  selector: 'app-uploadimg',
  templateUrl: './uploadimg.component.html',
  styleUrls: ['./uploadimg.component.scss']
})
export class UploadimgComponent implements OnInit {


  result: Subject<any> = new Subject<any>();
  selectedFiles: FileList;
  currentUpload: Upload;
  // imgObj       : ImgObj
  progress: { percentage: number } = { percentage: 0 };

  url: any = '';
  sId: any;
  modalVal: any;
  imgproperty: any = { };
  folder: string;
  isuploadbtndisabled = false;

  constructor(
    public modalRef: BsModalRef,
    private modalService: BsModalService,
    private domSanitizer: DomSanitizer,
    private uploadService: UploadService
  ) { }

  public title: any = 'Upload Image';

  ngOnInit() {
    this.modalVal = this.modalService.config.initialState;
    this.imgproperty.type = this.modalVal.mode;
    this.folder  = this.modalVal.folder;
  }

  fileChangeEvent(event) {

    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader();
      // tslint:disable-next-line: no-shadowed-variable
      reader.onload = (event: ProgressEvent) => {
        this.url = (<FileReader>event.target).result;
      };
      this.selectedFiles = event.target.files;
      reader.readAsDataURL(event.target.files[0]);
    }
  }

  modalHide() {
    this.result.next(null);
    this.modalRef.hide();
  }

  onSaveimgtoserver() {
    this.isuploadbtndisabled = true;
    const file = this.selectedFiles.item(0);
    this.currentUpload = new Upload(file);
    this.uploadService.pushUpload(this.currentUpload, this.progress, this.folder)
    .then((url) => {
      this.imgproperty.imguri = url;
      this.imgproperty.filename = this.currentUpload.file.name;
      this.result.next(this.imgproperty);
      this.modalRef.hide();
    });
  }

}

