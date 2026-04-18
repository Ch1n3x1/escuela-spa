import { Component, OnInit, inject, computed } from '@angular/core'; // 👈 computed es clave
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../core/services/auth';
import { UserService } from '../../../users/services/user'; 
import { CourseService } from '../../../courses/services/course'; 
import { EnrollmentService } from '../../../../core/services/enrollment.service'; // 👈 Tu nuevo servicio

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private userService = inject(UserService); 
  private courseService = inject(CourseService);
  private enrollmentService = inject(EnrollmentService); // 👈 Inyectado

  userRole: string | null = '';
  userEmail: string | null = '';

  usersCount: number = 0;
  coursesCount: number = 0;

  // 🚀 CONTADOR EN TIEMPO REAL
  // Accedemos a la Signal del servicio. Al ser computed, se actualiza solo.
  enrollmentsCount = computed(() => this.enrollmentService.getEnrolledCourses()().length);

  ngOnInit() {
    this.userRole = this.authService.getRole();
    this.userEmail = localStorage.getItem('userEmail') || 'usuario@escuela.edu';

    // Cargar conteos de la API (estos no son signals, son observables)
    this.userService.getUsers().subscribe(users => this.usersCount = users.length);
    this.courseService.getCourses().subscribe(courses => this.coursesCount = courses.length);
  }
}