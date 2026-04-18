import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { loginGuard } from './core/guards/login-guard';
import { roleGuard } from './core/guards/role-guard'; 

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    canActivate: [loginGuard],
    loadComponent: () => import('./features/auth/pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/pages/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'usuarios',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] }, 
    loadComponent: () => import('./features/users/pages/user-list/user-list').then(m => m.UserListComponent)
  },
  {
    path: 'cursos',
    canActivate: [authGuard],
    loadComponent: () => import('./features/courses/pages/course-list/course-list').then(m => m.CourseListComponent)
  },
  
  // 👇 AGREGAMOS ESTA RUTA AQUÍ:
  {
    path: 'matriculas',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['estudiante'] }, // Solo los estudiantes pueden entrar
    loadComponent: () => import('./features/enrollments/pages/enrollment-list/enrollment-list').then(m => m.EnrollmentListComponent)
  },

  { path: '**', redirectTo: 'login' }
];