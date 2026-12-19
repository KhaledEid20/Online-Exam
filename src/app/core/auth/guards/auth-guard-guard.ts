import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { inject } from '@angular/core';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService)
  const router = inject(Router)

  if(auth.isLoggedIn()){
    return true
  }
  auth.logOut();
  router.navigate(['/auth', 'login']);
  return false;
};
