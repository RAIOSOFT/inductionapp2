import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { tap, map, take } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';


const LOGIN_URL = 'https://quest-uk898.firebaseapp.com/';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
      return this.authService.currentUserObservable.pipe(
        take(1),
        map(user => {
          //  if (user) { this.notify.setSubdomainCokies('QuestID', user.uid); }
          return !!user;
        }),
        tap(loggedIn => {
          if (!loggedIn) {
            this.router.navigate(['/auth']);
          }
        })
      );
  }
}
