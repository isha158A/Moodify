import { CanActivate, Router } from "@angular/router";
import { Loginservice } from "../services/loginservice";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private loginService: Loginservice, private router: Router) {}

  canActivate(): boolean {
    if (this.loginService.isLoggedIn) return true;

    this.router.navigateByUrl('/login');
    return false;
  }
}
