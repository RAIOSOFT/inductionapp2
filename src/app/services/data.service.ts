import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private videoSource = new BehaviorSubject('');
  videodata = this.videoSource.asObservable();

  private urlSource = new BehaviorSubject('');
  urldata = this.urlSource.asObservable();

  private planSource = new BehaviorSubject('');
  plandata = this.planSource.asObservable();

  private navanames = new BehaviorSubject('');
  navdata = this.navanames.asObservable();



  private formstatus = new BehaviorSubject(false);
  checkformcompletiontion$ = this.formstatus.asObservable();

  constructor() { }
  getvideo(message: any) {
     this.videoSource.next(message);
  }
  getUrl(message: any) {
    this.urlSource.next(message);
  }
  getPlan(message: any) {
    this.planSource.next(message);
 }
 getnavname() {
return sessionStorage.getItem('navname');
  // this.navdata.next());
 }
  saveFormStatus(val) {
    this.formstatus.next(val);
  }
}
