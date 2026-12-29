import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Transaction } from './wallet.service';

@Component({
  selector: 'app-tx-list',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    <ul>
      @for (t of items(); track t.id) {
        <li><a [routerLink]="['/history', t.id]"><span>{{ t.title }}<small>{{ t.date | date: 'd MMM y' }}</small></span>
          <b [class.in]="t.type === 'in'">{{ t.type === 'in' ? '+' : '−' }}{{ t.amount | currency }}</b></a></li>
      } @empty { <li>No transactions found.</li> }
    </ul>`,
})
export class TxList { items = input.required<Transaction[]>(); }
