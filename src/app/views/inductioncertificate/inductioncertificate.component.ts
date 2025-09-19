import { Component, OnInit } from '@angular/core';
import { Starter } from './../../shared/interface/starter';
import { UserService } from './../../services/user.service';

@Component({
  selector: 'app-inductioncertificate',
  templateUrl: './inductioncertificate.component.html',
  styleUrls: ['./inductioncertificate.component.scss']
})
export class InductioncertificateComponent implements OnInit {
  starter: Starter;
  constructor(
    private userService: UserService
  ) {
    this.starter = new Starter();
  }

  ngOnInit() {
    this.userService.getUserByID()
    .then((obj: Starter) => {
      this.starter = obj;
    });
  }
  print() {
    window.print();
  }

}
