import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WalletService } from '../wallet.service';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    <section class="card narrow">
      <a routerLink="/history">Back to history</a>
      @if (wallet.loading()) { <p>Loading…</p> }
      @else if (tx(); as t) {
        <h1>{{ t.type === 'in' ? '+' : '−' }}{{ t.amount | currency }}</h1>
        <p>{{ t.title }}</p>
        <p class="muted">{{ t.date | date: 'd MMM y' }}, {{ t.type === 'in' ? 'money in' : 'money out' }}</p>
        <p class="muted">Reference: {{ t.id }}</p>
      } @else { <p>Transaction not found.</p> }
    </section>`,
})
export class Detail {
  wallet = inject(WalletService);
  id = input.required<string>();
  tx = computed(() => this.wallet.items().find(t => t.id === Number(this.id())));
}
