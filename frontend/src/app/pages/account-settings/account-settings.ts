import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
@Component({
  selector: 'app-account-settings',
  imports: [ReactiveFormsModule,BrowserModule],
  standalone: true, 
  templateUrl: './account-settings.html',
  styleUrl: './account-settings.css',
})
export class AccountSettings {
  form;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      name: ['Rahul Sharma'],
      email: ['rahul@example.com'],
      phone: ['+91 98765 43210'],
      language: ['English'],
      maturity: ['Adult (18+)']
    });
  }


  
  save() {
    this.http.put('http://localhost:5000/api/user/update', this.form.value)
      .subscribe(res => {
        console.log('Saved', res);
      });
  }

  close() {
    console.log('Close modal');
  }
}
