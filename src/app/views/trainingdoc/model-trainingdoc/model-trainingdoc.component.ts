import { UserService } from './../../../services/user.service';
import { NgForm } from '@angular/forms';
import { AddDocumentComponent } from './../add-document/add-document.component';
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { TrainingService } from './../../../services/training.service';
import { UtilityService } from './../../../services/utility.service';
import { Document } from '../../../shared/interface/training';

@Component({
  selector: 'app-model-trainingdoc',
  templateUrl: './model-trainingdoc.component.html',
  styleUrls: ['./model-trainingdoc.component.scss']
})
export class ModelTrainingdocComponent implements OnInit {


  result: Subject<any> = new Subject<any>();
  public documents;
  selectedTypeObj: any = { id: '', docid: '', title: ''};
  mode: any;
  title = 'Training Documents';
  public searchText: string;
  modeltype: any;
  document: Document;
  constructor(
    public modalRef: BsModalRef,
    private bsModalService: BsModalService,
    public utilityService: UtilityService,
    private trainingService: TrainingService,
    private userservice: UserService,
  ) {
    this.document = new Document();
    }

  ngOnInit() {
    const modalVal = this.bsModalService.config.initialState;
    this.mode = (modalVal['val']);
    this.getlistfromServer();
    this.modeltype = 'certificate list';
  }

  getlistfromServer() {
    this.trainingService.readDoclist()
    .subscribe((data: any) => {
      this.documents = data.sort(this.sortByTitle);
    }, err => console.error(err));
  }

  sortByTitle(a, b) {
    if (a.title < b.title) {
      return -1;
    } else {return 1; }
  }


  onItemChange(item) {
    this.selectedTypeObj = item;
  }

  modalHide() {
    this.result.next('dorp');
    this.modalRef.hide();
  }
  openModal(obj) {
    this.modeltype = 'new certificate';
    // this.modalRef.hide();
    // const initialState = { doc: obj };
    // this.modalRef = this.bsModalService.show(AddDocumentComponent,
    // { animated: true, ignoreBackdropClick: true, initialState});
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
      this.addDocument();
      // if (!this.isUpdate) {
      //  if (!this.checkDuplication(val)) {
      //   this.addDocument();
      //  } else {
      //   //  this.notify.showError('Item already exists !');
      //    form.form.reset();
      //   }
      // } else { }
    }
  }

  // checkDuplication(title) {
  //   let found = false;
  //   for (let i = 0; i < this.certificates.length; i ++) {
  //     if (title === this.certificates[i].title) {
  //       found = true;
  //     }
  //   }
  //   return found;
  // }

  private addDocument() {
    this.document.isapproved = false;
    this.document.docid = `DOC${new Date().getMinutes()}${new Date().getSeconds()}${new Date().getMilliseconds()}`;
    // this.notify.onRequestStarted();
      this.userservice.addItem(this.document)
      .then(() => {
        // this.document = new Document();
        this.selectedTypeObj.id = this.document.docid;
        this.selectedTypeObj.title = this.document.title;
        this.selectedTypeObj.docid = this.document.docid;
        // this.notify.onRequestFinished();
        // this.notify.showInfo('Add new item');
        this.onSelctedItem();
        this.modalRef.hide();
      }, err => console.log(err));
  }

  onSelctedItem() {
    const sel_obj = {
      sel_type : this.selectedTypeObj,
      val : this.mode
    };
    this.result.next(sel_obj);
    this.modalRef.hide();
  }

}
