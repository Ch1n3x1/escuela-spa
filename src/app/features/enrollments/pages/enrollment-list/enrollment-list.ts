import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrollmentService } from '../../../../core/services/enrollment.service';

@Component({
  selector: 'app-enrollment-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enrollment-list.html',
  styleUrls: ['./enrollment-list.css']
})
export class EnrollmentListComponent implements OnInit {
  private enrollmentService = inject(EnrollmentService);
  
  // 1. Cambiamos el tipo para que acepte la Signal o simplemente usamos el valor
  myEnrollments: any[] = [];

  ngOnInit() {
    this.loadEnrollments();
  }

  loadEnrollments() {
    // 💡 LA CORRECCIÓN: getEnrolledCourses() devuelve la Signal, 
    // y el segundo () extrae el array de adentro.
    this.myEnrollments = this.enrollmentService.getEnrolledCourses()();
  }

  remove(id: number) {
    if (confirm('¿Deseas eliminar esta matrícula?')) {
      this.enrollmentService.disenroll(id);
      // 💡 Volvemos a llamar para actualizar la vista local
      this.loadEnrollments(); 
    }
  }
}