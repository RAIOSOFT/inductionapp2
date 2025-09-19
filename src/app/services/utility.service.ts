import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {

  public _loading = false;
  inductiondata: any;

  constructor(
  ) { }

  get loading () {
    return this._loading;
  }

  startSpinner(): void {
    this._loading = true;
  }

  endSpinner(): void {
    this._loading = false;
  }
}
