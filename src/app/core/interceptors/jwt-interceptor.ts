import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { catchError, throwError } from 'rxjs'; // <-- RxJS para el manejo de errores

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  let clonedRequest = req;

  if (token && !req.url.includes('/login')) {
    clonedRequest = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  // Enviamos la petición y ESCUCHAMOS los errores globales
  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      // Si la API nos devuelve un 401 (No Autorizado) o Token Expirado
      if (error.status === 401) {
        alert('Tu sesión ha expirado o no es válida. Por favor, vuelve a iniciar sesión.');
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};