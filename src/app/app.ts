import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    @if (router.url !== '/login') {
      <nav>
        <a routerLink="/dashboard" routerLinkActive="on"><span aria-hidden="true">⌂</span> Dashboard</a>
        <a routerLink="/history" routerLinkActive="on"><span aria-hidden="true">≡</span> History</a>
        <a routerLink="/transfer" routerLinkActive="on"><span aria-hidden="true">⇄</span> Transfer</a>
        <button class="ghost" (click)="logout()">Sign out</button>
      </nav>
    }
    <main><router-outlet /></main>`,
})
export class App {
  router = inject(Router);
  logout() { sessionStorage.removeItem('demo-user'); this.router.navigateByUrl('/login'); }
}
