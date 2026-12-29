import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Demo only: no real authentication
export const authGuard: CanActivateFn = () =>
  sessionStorage.getItem('demo-user') ? true : inject(Router).createUrlTree(['/login']);
