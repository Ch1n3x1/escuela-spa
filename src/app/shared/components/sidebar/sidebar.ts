import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, TitleCasePipe } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router'; // 👈 Añadimos NavigationEnd
import { AuthService } from '../../../core/services/auth';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, TitleCasePipe],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  userEmail: string = '';
  userRole: string = '';

  constructor() {
    // 💡 Detecta cuando cambias de página y refresca los datos del usuario
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.refreshUserData();
    });
  }

  ngOnInit() {
    this.refreshUserData();
  }

  refreshUserData() {
    // Esta función actualiza los datos sin recargar la página
    const role = this.authService.getRole();
    this.userRole = role ? role.toLowerCase() : 'estudiante';

    if (isPlatformBrowser(this.platformId)) {
      this.userEmail = localStorage.getItem('userEmail') || 'usuario@escuela.edu';
    }
  }

  logout() {
    this.authService.logout();
    this.userRole = ''; // Limpiamos datos
    this.userEmail = '';
    this.router.navigate(['/login']);
  }
}