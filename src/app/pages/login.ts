import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <form class="card narrow" [formGroup]="form" (ngSubmit)="login()">
      <h1>Sign in</h1>
      <label>Email<input type="email" formControlName="email"></label>
      <label>Password<input type="password" formControlName="password"></label>
      <button [disabled]="form.invalid">Sign in</button>
      <p class="muted">Demo: any email, password of 6+ characters.</p>
    </form>`,
})
export class Login {
  private router = inject(Router);
  form = inject(FormBuilder).nonNullable.group({
    email: ['demo@wallet.test', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(6)]],
  });
  login() {
    if (this.form.invalid) return;
    sessionStorage.setItem('demo-user', this.form.getRawValue().email);
    this.router.navigateByUrl('/dashboard');
  }
}
