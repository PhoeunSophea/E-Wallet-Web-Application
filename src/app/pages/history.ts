import { Component, computed, inject, signal } from '@angular/core';
import { TxList } from '../tx-list';
import { WalletService } from '../wallet.service';

@Component({
  imports: [TxList],
  template: `
    <section class="card">
      <h1>History</h1>
      <input #q placeholder="Search by name" aria-label="Search by name" (input)="query.set(q.value); page.set(1)">
      <label>From date<input #d type="date" (input)="from.set(d.value); page.set(1)"></label>
      <select #s aria-label="Type" (change)="type.set(s.value); page.set(1)">
        <option value="all">All types</option><option value="in">Money in</option><option value="out">Money out</option>
      </select>
      @if (wallet.loading()) { <p>Loading…</p> }
      @else if (wallet.error()) { <p>Could not load data. <button (click)="wallet.load()">Try again</button></p> }
      @else { <app-tx-list [items]="visible()" />
        <div class="pager">
          <button class="ghost" [disabled]="page() === 1" (click)="page.set(page() - 1)">Previous</button>
          <span>Page {{ page() }} of {{ pages() }}</span>
          <button class="ghost" [disabled]="page() >= pages()" (click)="page.set(page() + 1)">Next</button>
        </div> }
    </section>`,
})
export class History {
  wallet = inject(WalletService);
  query = signal('');
  type = signal('all');
  from = signal('');
  page = signal(1);
  pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / 4)));
  visible = computed(() => this.filtered().slice((this.page() - 1) * 4, this.page() * 4));
  filtered = computed(() => this.wallet.sorted().filter(t =>
    t.title.toLowerCase().includes(this.query().toLowerCase()) && (this.type() === 'all' || t.type === this.type()) && t.date >= this.from()));
}
