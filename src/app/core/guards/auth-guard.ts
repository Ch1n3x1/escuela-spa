import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  // Inyectamos los servicios que necesitamos (Angular Moderno)
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificamos si existe el token en el LocalStorage
  if (authService.getToken()) {
    return true; // ¡Tiene token! Lo dejamos pasar.
  } else {
    // No tiene token. Lo mandamos de regreso al login.
    router.navigate(['/login']);
    return false;
  }
};
