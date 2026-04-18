import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; 
import { jwtInterceptor } from './core/interceptors/jwt-interceptor'; // ¡Solo 1 vez!

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // 3. Lo activamos aquí
    provideHttpClient(withInterceptors([jwtInterceptor])) 
  ]
};