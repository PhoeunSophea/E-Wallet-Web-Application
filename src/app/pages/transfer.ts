import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletService } from '../wallet.service';

@Component({
  imports: [ReactiveFormsModule, CurrencyPipe],
  template: `
    <form class="card narrow" [formGroup]="form" (ngSubmit)="review()">
      <h1>Send money</h1>
      <p class="muted">Balance: {{ wallet.balance() | currency }}</p>
      <label>Recipient<input formControlName="to"></label>
      <label>Amount (USD)<input type="number" step="0.01" formControlName="amount"></label>
      @if (message()) { <p role="status">{{ message() }}</p> }
      @if (confirming()) {
        <p>Send {{ form.getRawValue().amount | currency }} to {{ form.getRawValue().to }}?</p>
        <button type="button" (click)="confirm()">Confirm</button>
        <button type="button" class="ghost" (click)="confirming.set(false)">Cancel</button>
      } @else { <button [disabled]="form.invalid || wallet.loading() || wallet.error()">Review</button> }
    </form>`,
})
export class Transfer {
  wallet = inject(WalletService);
  confirming = signal(false);
  message = signal('');
  form = inject(FormBuilder).group({
    to: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    amount: [null as number | null, [Validators.required, Validators.min(0.01), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
  });
  constructor() { this.form.valueChanges.subscribe(() => this.confirming.set(false)); }
  review() {
    if (this.form.invalid) return;
    const over = this.form.getRawValue().amount! > this.wallet.balance();
    this.message.set(over ? 'Amount is more than your balance.' : '');
    this.confirming.set(!over);
  }
  confirm() {
    const { to, amount } = this.form.getRawValue();
    this.wallet.send(to!.trim(), amount!);
    this.form.reset();
    this.message.set('Money sent (demo).');
  }
}
