import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BG_IMG_URL } from '../../../main';
import { LOGO_URL } from '../../../main';
import { Navbar } from '../navbar/navbar';
import { Login } from '../login/login';
import { AuthService } from '../../services/auth';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  authService = inject(AuthService);
  bgUrl = BG_IMG_URL;
  logoUrl = LOGO_URL;
  showPassword = false;
  toastr = inject(ToastrService);
  existingUsers = [
    {
      email: 'isha@gmail.com',
      password: '123456',
    },
  ];
  profileForm = new FormGroup({
    firstname: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastname: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });
  router = inject(Router);
  signupError = false;
onSubmit() {
  if (this.profileForm.invalid) return;

  const user = {
    firstName: this.profileForm.value.firstname,
    lastName: this.profileForm.value.lastname,
    email: this.profileForm.value.email,
    password: this.profileForm.value.password,
  };

  this.authService.signup(user).subscribe({
    next: (res: any) => {
      console.log('Signup success:', res);

  
      this.toastr.success('Account created 🎉', 'Welcome!');

      this.router.navigate(['/login']);
    },

    error: (err) => {
      console.log('Signup error:', err);

      this.toastr.error(
        err?.error?.message || 'Signup failed',
        'Error'
      );
    }
  });
}
}

