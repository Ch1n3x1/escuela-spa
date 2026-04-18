import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.getToken()) {
    // Si ya tiene sesión, lo pateamos al dashboard (no tiene por qué ver el login)
    router.navigate(['/dashboard']);
    return false;
  }
  return true; // Si no tiene sesión, lo dejamos ver la pantalla de login
};