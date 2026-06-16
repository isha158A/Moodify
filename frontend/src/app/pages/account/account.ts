import { Component, inject } from '@angular/core';
import { BG_IMG_URL, LOGO_URL } from '../../../main';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { User } from '../../services/user';
@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  bgUrl = BG_IMG_URL;
  profileForm!: FormGroup;
  router = inject(Router);
  isEditing: boolean = false;
  showDeleteModal: boolean = false;
  isLoading = false;
  user = {
    firstName: 'Isha',
    lastName: 'Arora',
    email: 'isha@gmail.com',
    phone: '+91 1234567890',
  };

  constructor(
    private fb: FormBuilder,
    private userService: User,
    private toastr: ToastrService,
    private location: Location
  ) {}
  ngOnInit() {
    this.profileForm = this.fb.group({
      firstName: [{ value: '', disabled: true }],
      lastName: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }],
      phone: [{ value: '', disabled: true }],
    });

    this.getUser();
  }

  goBack() {
    this.location.back();
  }
 toggleEdit() {
    this.isEditing = !this.isEditing;

    if (this.isEditing) {
      this.profileForm.enable();
      this.profileForm.controls['email'].disable();
    } else {
      this.profileForm.disable();
      this.getUser();
    }
  
}
  getUser() {
  const token = localStorage.getItem('token');

  if (!token) {
    this.router.navigateByUrl('/login');
    return;
  }

  this.userService.getProfile(token).subscribe({
    next: (res: any) => {
      const user = res.user;

      this.profileForm.patchValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone || '',
      });
    },
    error: () => {
      this.router.navigateByUrl('/login');
    }
  });
}
  saveChanges() {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.isLoading = true;
    const data = {
      firstName: this.profileForm.value.firstName,
      lastName: this.profileForm.value.lastName,
      phone: this.profileForm.value.phone,
    };
this.userService.updateProfile(data, token).subscribe({
  next: () => {
    this.isLoading = false;
    this.isEditing = false;
    this.profileForm.disable();
    this.toastr.success('Profile updated successfully');
    this.getUser();
  },
  error: () => {
    this.isLoading = false;
    this.toastr.error('Update failed ❌');
  }
});
  }
  toggleDelete() {
    if (confirm('Are you sure you want to delete your account?')) {
      this.user = { firstName: '', lastName: '', email: '', phone: '' };
      this.profileForm.reset();
      localStorage.removeItem('user');
      this.router.navigateByUrl('/login');
    }
  }
  openDeleteModal() {
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }
  confirmDelete() {
    const token = localStorage.getItem('token');

    this.userService.deleteAccount(token!).subscribe(() => {
      localStorage.clear();
      this.router.navigateByUrl('/login');
    });
  }
}
