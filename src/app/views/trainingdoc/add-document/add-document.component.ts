import { DataService } from './../../../services/data.service';
import { UserService } from './../../../services/user.service';
import { ModelTrainingdocComponent } from './../model-trainingdoc/model-trainingdoc.component';
import { Component, OnInit } from '@angular/core';
import { Document } from './../../../shared/interface/training';
import { NgForm } from '@angular/forms';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { TrainingService } from './../../../services/training.service';

@Component({
  selector: 'app-add-document',
  templateUrl: './add-document.component.html',
  styleUrls: ['./add-document.component.scss']
})
export class AddDocumentComponent implements OnInit {

  document: Document;
  isUpdate = false;
  certificates = [];

  constructor(
    private trainingService: TrainingService,
    private userservice: UserService,
    public dataservice: DataService,
    public modalService: BsModalService,
    public bsModalRef: BsModalRef
  ) {
    this.document = new Document();
  }

  ngOnInit() {
    this.loadDocumentList();
    const modalVal = this.modalService.config.initialState;
    if (modalVal['doc']) {
      this.isUpdate = true;
      this.document = modalVal['doc'];
    }
  }

  loadDocumentList() {
    this.trainingService.readDoclist()
    .subscribe((doc: any) => {
      this.certificates = doc;
    }, err => console.log(err));
  }

  onSubmit(form: NgForm) {
    const val = form.value.title;
    form.form.updateValueAndValidity();
    if (form.form.invalid) {
      Object.keys(form.form.controls).forEach(key => {
        form.form.get(key).markAsDirty();
      });
      // this.notify.showError('please be sure to fill in all required fields');
      return;
    } else {
      if (!this.isUpdate) {
       if (!this.checkDuplication(val)) {
        this.addDocument();
       } else {
        //  this.notify.showError('Item already exists !');
         form.form.reset();
        }
      } else { this.editDocument(); }
    }
  }

  checkDuplication(title) {
    let found = false;
    for (let i = 0; i < this.certificates.length; i ++) {
      if (title === this.certificates[i].title) {
        found = true;
      }
    }
    return found;
  }

  private addDocument() {
    this.document.isapproved = false;
    // this.notify.onRequestStarted();
      this.userservice.addItem(this.document)
      .then(() => {
        this.document = new Document();
        // this.notify.onRequestFinished();
        // this.notify.showInfo('Add new item');
        this.bsModalRef.hide();
      }, err => console.log(err));
  }

  private editDocument() {
    // this.notify.onRequestStarted();
      this.trainingService.updateItem(this.document.id, this.document)
      .then(() => {
        this.document = new Document();
        // this.notify.onRequestFinished();
        // this.notify.showInfo('Update item');
        this.bsModalRef.hide();
      }, err => console.log(err));
  }

}
