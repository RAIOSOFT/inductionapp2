import { Component, OnInit } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal/bs-modal-ref.service';
import { UtilityService } from './../../../services/utility.service';
import { ModelTrainingdocComponent } from './../model-trainingdoc/model-trainingdoc.component';
import { Training, Document, User } from '../../../shared/interface/training';
import { UserService } from './../../../services/user.service';
import { UploadimgComponent } from './../../../shared/uploadimg/uploadimg.component';
import { DataService } from './../../../services/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trainingsheet',
  templateUrl: './trainingsheet.component.html',
  styleUrls: ['./trainingsheet.component.scss']
})
export class TrainingsheetComponent implements OnInit {

  modalRef: BsModalRef;
  training: Training;
  username: string;
  uid: string;
  userdocs = [];
  start_date: any;
  imageURL = [];
  newdate = { exdate: '' };
  currentdt = new Date().getTime();

  constructor(
    public modalService: BsModalService,
    public utilityService: UtilityService,
    private userService: UserService,
    private data: DataService,
    private router: Router

  ) {
    this.username = this.userService.getName();
    this.uid = this.userService.getUID();
    this.loaduserDocs();
  }

  ngOnInit() {
    this.initilizePage();
    this.data.getUrl(this.router.url);

  }

  initilizePage() {
    this.training = new Training();
    this.training.document = new Document();
    this.training.docuser = new User();
    this.training.docuser.displayName = this.username;
    this.training.docuser.uid = this.uid;
    this.training.document.creatbyname = this.username;
    this.training.document.creatbyuid = this.uid;
    this.start_date = '';
    this.imageURL = [];
    this.userService.changeStatus('training');
  }

  presentModal() {
    const initialState = { val: 'Training' };
    this.modalRef = this.modalService.show(ModelTrainingdocComponent,
      { animated: true, ignoreBackdropClick: true, initialState });
    this.modalRef.content.result.subscribe((result) => {
      if (result.val === 'Training') {
        this.training.document.title = result.sel_type.title;
        this.training.document.docid = result.sel_type.id;
      }
    });
  }

  onAddItem() {
    if (!this.training.document.title) {
      alert('Please select a certificate');
    } else {
      if (!this.checkDuplicate()) {
        this.userService.createDoc(this.training, this.uid)
          .then(() => {
            this.userService.changeStatus('training');
            this.initilizePage();
            this.loaduserDocs();
          }, err => console.error(err));
      } else {
        alert('Certificate already added')
        this.initilizePage();
      }
    }
  }

  loaduserDocs() {
    this.userService.orderbyUid(this.uid)
      .then((data: any) => {
        this.userdocs = data;
      }, err => console.error(err));
  }

  onRemoveItem(key) {
    if (confirm('Are you sure to delete this item')) {
      this.userService.onRemoveDoc(this.training.docuser.uid, key)
        .then(() => {
          this.loaduserDocs();
        });
    }
  }

  checkDuplicate() {
    let found = false;
    for (let i = 0; i < this.userdocs.length; i++) {
      if (this.userdocs[i]['docid'] === this.training.document.docid) {
        found = true;
      }
    }
    return found;
  }

  onAddImage(obj, index) {
    const initialState = {
      title: 'Upload Training Doc',
      mode: 'Training',
      folder: 'training'
    };
    if (!this.userdocs[index]['imageURL']) { this.userdocs[index]['imageURL'] = []; }
    this.modalRef = this.modalService.show(UploadimgComponent,
      { animated: true, ignoreBackdropClick: true, initialState });
    this.modalRef.content.result.subscribe((result) => {
      if (result['type'] === 'Training') {
        this.userdocs[index]['imageURL'].push(result['imguri']);
        this.onUpdate(obj.docid, this.userdocs[index]['imageURL']);
      }
    });
  }

  onUpdate(key, obj) {
    this.userService.updateImage(this.userService.getUID(), key, obj)
      .then((res) => {
        this.loaduserDocs();
      }, err => console.error(err));
  }

  onPdfSelect(url) {
    window.open(url, '_blank');
  }

  sortItemByTitle(a, b) {
    if (a.title < b.title) { return -1; }
    if (a.title > b.title) { return 1; }
    return 0;
  }

  // updateStatus() {
  //   this.utilityService.newEvent('update');
  // }

  startDateChange(e, id, index) {
    if (e) {
      const dt = e;
      this.userdocs[index].exdate = e;
      const exdate = new Date(dt).getTime();
      this.userService.updateExpedate(this.userService.getUID(), id, exdate);
    }
  }

  // subhash code
  printPage() {
    window.print();
  }

}


// dateView( ) {
//   // console.log(id , key)
//   // this.userService.updateExpedate(this.userService.getUID(), this.keyvalue, this.expdate )
//   // .then((res) => {
//   //   this.loaduserDocs();
//   // }, err => console.error(err));
//   // this.myModal.hide()
// }
// shows(key){
//   // this.keyvalue=key
//   // this.myModal.show()

// }