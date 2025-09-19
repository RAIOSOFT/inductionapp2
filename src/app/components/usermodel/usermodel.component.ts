import { Component, OnInit } from '@angular/core';
import { UserService } from './../../services/user.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
@Component({
  selector: 'app-usermodel',
  templateUrl: './usermodel.component.html',
  styleUrls: ['./usermodel.component.scss']
})
export class UsermodelComponent implements OnInit {

  items = [];
  mode: any;
  result: Subject<any> = new Subject<any>();
  public searchText: string;
  constructor(
    private userService: UserService,
    public modalRef: BsModalRef,
    private bsModalService: BsModalService,
  ) { }

  ngOnInit() {
    const modalVal = this.bsModalService.config.initialState;
  }
  async onChangeWord(e) {
    this.items = [];
    const searchWord = e;
    if (!searchWord || searchWord.length < 2) {
      this.items = [];
      return;
    } else {
      this.userService.userList(searchWord)
      .subscribe((list) => {
        this.items =  list.filter((item: any) => item.isEnabled === true);
      });
    }

  }
  selecteemployee(item) {
    const sel_obj = {
      val : item,
    };
    this.result.next(sel_obj);
    this.modalRef.hide();
  }
  modalHide() {
    this.modalRef.hide();
  }
}
