import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './../auth.service';
import { User } from './../user';
import { UtilityService } from './../../services/utility.service';

const UID = 'inductionID';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  user: User;

  constructor(
    private authService: AuthService,
    public utilityService: UtilityService,
    private router: Router
  ) {
    this.user = new User();
    // window.location.href = 'https://marlboroughquest-uk-inductionapp.web.app'
  }

  tryLogin(form: NgForm) {
    const email    = form.value.email;
    const password = form.value.password;
    this.utilityService.startSpinner();
    this.authService.userLogin(email, password)
    .then((res: any) => {
      const uid = res.user.uid;
      form.form.disable();
      this.utilityService.endSpinner();
      this.router.navigate(['/personel']);
    }).catch((err: Error) => {
      this.utilityService.endSpinner();
      alert(err.message);
    });
  }
}
