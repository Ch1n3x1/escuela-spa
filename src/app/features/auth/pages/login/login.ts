import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        // Si el servidor dice "ok", lo mandamos a la ruta protegida
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        // Si hay error (credenciales malas), mostramos un mensaje
        this.errorMessage = 'Credenciales inválidas. Intenta nuevamente.';
      }
    });
  }
}