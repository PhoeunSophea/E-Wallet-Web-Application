import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

export interface Transaction { id: number; title: string; type: 'in' | 'out'; amount: number; date: string; category: string; }

@Injectable({ providedIn: 'root' })
export class WalletService {
  private http = inject(HttpClient);
  readonly items = signal<Transaction[]>([]);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly income = computed(() => this.total('in'));
  readonly expense = computed(() => this.total('out'));
  readonly balance = computed(() => this.income() - this.expense());
  readonly sorted = computed(() => [...this.items()].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id));

  readonly spending = computed(() => {
    const cents = new Map<string, number>();
    for (const t of this.items().filter(t => t.type === 'out'))
      cents.set(t.category, (cents.get(t.category) ?? 0) + Math.round(t.amount * 100));
    const total = [...cents.values()].reduce((a, b) => a + b, 0);
    return [...cents].map(([name, c]) => ({ name, amount: c / 100, percent: (c / total) * 100 })).sort((a, b) => b.amount - a.amount);
  });

  constructor() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set(false);
    this.http.get<Transaction[]>('mock/transactions.json').subscribe({
      next: data => { this.items.set(data); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); },
    });
  }

  send(to: string, amount: number) {
    const date = new Date().toLocaleDateString('en-CA');
    this.items.update(list => [...list, { id: Date.now(), title: `To ${to}`, type: 'out', amount, date, category: 'Transfer' }]);
  }

  private total(type: Transaction['type']) {
    return this.items().filter(t => t.type === type).reduce((sum, t) => sum + Math.round(t.amount * 100), 0) / 100;
  }
}
