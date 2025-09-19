import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/auth';
import { Observable, Subject } from 'rxjs';
import * as firebase from 'firebase/app';
import { Router } from '@angular/router';

// const ROLES = ['HR', 'QHSE'];
const USER_DB = 'employeesList';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isloggedIn: boolean = false;
  private authState: Observable<firebase.User>;
  // status = new Subject<boolean>();

  constructor(
    private afAuth: AngularFireAuth,
    private router: Router,
  ) {
    // this.afAuth.authState.subscribe(user => {
    //   if (user) {
    //     this.fetchRole(user.uid);
    //   }
    // });
  }

  // async fetchRole(uid) {
  //   const q1 = firebase.database().ref(USER_DB).child(uid);
  //   const ref =  q1.orderByKey().equalTo('role');
  //   ref.once('value', (snap) => {
  //     const role = snap.val().role;
  //     const value  = ROLES.includes(role);
  //     this.setAdminStatus(value);
  //   });
  // }

  isUserLoggedIn(): boolean {
    return this.isloggedIn;
  }

  private handleError(error: Error) {
    alert(error.message);
  }

  // setAdminStatus(status: boolean): void {
  //   this.status.next(status);
  // }

  // get isAdmin$() {
  //   return this.status.asObservable();
  // }

  get currentUserObservable(): any {
    return this.afAuth.authState;
  }

  get authenticated(): boolean {
    return this.authState !== null;
  }

  userLogin(email: string, password: string) {
    return new Promise((resolve, reject) => {
      this.afAuth.signInWithEmailAndPassword(email, password)
      .then((credentials) => {
        resolve(credentials);
      })
      .then(() => console.log('you have successfully signedin', 'Welcome back!'))
      .catch(error => reject(error));
    });
  }
  logout() {
    this.afAuth.signOut()
    .then(() => {
      this.router.navigate(['/auth/login']);
    });
  }

  // isLoggedIn() {
  //   const promise = new Promise((resolve, reject) => {
  //     this.afAuth.authState.subscribe(res => {
  //       if (res && res.uid) {
  //         console.log('user is logged in');
  //         resolve(true);
  //       } else {
  //         console.log('user not logged in');
  //         resolve(false);
  //       }
  //     });
  //   });
  //   return promise;
  //   }
}
