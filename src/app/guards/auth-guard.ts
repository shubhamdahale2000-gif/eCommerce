import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  // If trying to access login while logged in → go home
  if (state.url === '/login' && token) {
    router.navigate(['/home']);
    return false;
  }

  // If trying to access protected route without token
  if (!token && state.url !== '/login') {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
