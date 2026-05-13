import { CanActivateFn, Router } from '@angular/router';

import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  // Check browser
  if (typeof window !== 'undefined') {

    const token =
      localStorage.getItem('token');

    if (token) {

      return true;

    }

  }

  router.navigate(['/login']);

  return false;

};