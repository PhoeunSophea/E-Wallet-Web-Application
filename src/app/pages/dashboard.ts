import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TxList } from '../tx-list';
import { WalletService } from '../wallet.service';

@Component({
  imports: [CurrencyPipe, DecimalPipe, RouterLink, TxList],
  template: `
    @if (wallet.loading()) { <p>Loading…</p> }
    @else if (wallet.error()) { <p>Could not load data. <button (click)="wallet.load()">Try again</button></p> }
    @else {
      <section class="balance">
        <p>Available balance</p>
        <h1>{{ wallet.balance() | currency }}</h1>
        <p>≈ {{ wallet.balance() * 4000 | number: '1.0-0' }} ៛ (demo rate)</p>
        <a routerLink="/transfer">Send money</a>
      </section>
      <div class="stats">
        <div class="card">Money in<b class="in">{{ wallet.income() | currency }}</b></div>
        <div class="card">Money out<b>{{ wallet.expense() | currency }}</b></div>
      </div>
      <section class="card"><h2>Spending by category</h2>
        @for (c of wallet.spending(); track c.name) {
          <div class="row"><span>{{ c.name }}</span><b>{{ c.amount | currency }}</b></div>
          <div class="track"><div class="bar" [style.width.%]="c.percent"></div></div>
        } @empty { <p>No spending yet.</p> }
      </section>
      <section class="card"><h2>Recent transactions</h2><app-tx-list [items]="wallet.sorted().slice(0, 4)" /></section>
    }`,
})
export class Dashboard { wallet = inject(WalletService);
}
