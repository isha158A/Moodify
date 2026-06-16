import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Loginservice } from '../../services/loginservice';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BG_IMG_URL, LOGO_URL } from '../../../main';
import { Navbar } from '../navbar/navbar';
import { Signup } from '../signup/signup';
import { Home } from '../home/home';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  toastr = inject(ToastrService);
  logoUrl = LOGO_URL;
  bgUrl = BG_IMG_URL;
  loginService = inject(Loginservice);
  router = inject(Router);
  loginError: string = '';
  showPassword = false;
  profileForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
  });
  onSubmit() {
    if (this.profileForm.invalid) return;

    const { email, password } = this.profileForm.getRawValue();

    this.loginService.login(email, password).subscribe({
      next: (res: any) => {
        if (res?.success && res?.token) {
          this.loginService.saveToken(res.token);
           localStorage.setItem('token', res.token); 
          localStorage.setItem('user', JSON.stringify(res.user));
          this.toastr.success('Welcome back ', 'Login Successful');

          this.router.navigateByUrl('/home');
        } else {
          this.toastr.error(res.message || 'Login failed');
        }
      },
      error: (err) => {
        this.toastr.error(err?.error?.message || 'Something went wrong', 'Login Failed');
      },
    });
  }
}
