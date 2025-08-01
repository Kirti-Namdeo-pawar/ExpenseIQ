import { Component } from '@angular/core';
import {  ReactiveFormsModule,FormBuilder, FormGroup, Validators, NgForm } from '@angular/forms';
import { Authenticate } from '../services/authenticate';
import { NgModule } from '@angular/core';
import { provideRouter, RouterLink } from '@angular/router';
import { Router, RouterModule } from '@angular/router';

//import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-auth',
 
  imports: [ ReactiveFormsModule,RouterModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
  
})
export class Auth {
authForm: FormGroup;
  isLoginMode = true;

  constructor(
    private fb: FormBuilder,
    private authService: Authenticate,
    private router: Router
  ) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      mobile: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['']
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  onSubmit() {
    if (this.authForm.invalid) return;

    const { email, password, mobile, confirmPassword } = this.authForm.value;

    if (!this.isLoginMode && password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (this.isLoginMode) {
      this.authService.login(email, password).then(() => {
        alert("Login successful!");
        this.router.navigate(['/main-expense']);
      }).catch(err => {
        alert('Login failed: ' + err.message);
      });
    } else {
      this.authService.signup(email, password, mobile).then(() => {
        alert("Signup successful! Please login now.");
        this.isLoginMode = true;  // Switch to login mode
      }).catch(err => {
        alert('Signup failed: ' + err.message);
      });
    }

    this.authForm.reset();
  }

  get f() {
    return this.authForm.controls;
  }

}
