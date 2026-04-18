import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // Obtenemos qué roles tienen permiso para entrar a esta ruta
  const expectedRoles = route.data['roles'] as Array<string>;
  const userRole = authService.getRole();

  if (userRole && expectedRoles.includes(userRole)) {
    return true; // Si su rol está en la lista de permitidos, pasa
  } else {
    alert('Acceso denegado: No tienes permisos de Administrador para ver esta sección.');
    router.navigate(['/dashboard']);
    return false;
  }
};