import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course';
import { StatusColorDirective } from '../../../../shared/directives/status-color';
import { AuthService } from '../../../../core/services/auth'; 
// 1. Asegúrate de que el import del nuevo servicio sea correcto
import { EnrollmentService } from '../../../../core/services/enrollment.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusColorDirective],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseListComponent implements OnInit {
  courses: any[] = [];
  private courseService = inject(CourseService);
  private authService = inject(AuthService);
  // 2. Inyectamos el servicio de matrículas
  private enrollmentService = inject(EnrollmentService);

  newCourse = { title: '', description: '', status: 'Activo' };
  editingId: number | null = null;
  userRole = this.authService.getRole();

  get canEdit() {
    return this.userRole === 'admin' || this.userRole === 'profesor';
  }

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  // 3. Función para que el estudiante se matricule
  enroll(course: any) {
    this.enrollmentService.enroll(course);
  }

  saveCourse() {
    if (!this.newCourse.title) return alert('El título es obligatorio');
    if (this.editingId) {
      this.courseService.updateCourse(this.editingId, this.newCourse).subscribe(() => {
        this.loadCourses();
        this.resetForm();
      });
    } else {
      this.courseService.addCourse(this.newCourse).subscribe(() => {
        this.loadCourses();
        this.resetForm();
      });
    }
  }

  editCourse(course: any) {
    this.editingId = course.id;
    this.newCourse = { title: course.title, description: course.description, status: course.status };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteCourse(id: number) {
    if (confirm('¿Estás seguro?')) {
      this.courseService.deleteCourse(id).subscribe(() => this.loadCourses());
    }
  }

  resetForm() {
    this.editingId = null;
    this.newCourse = { title: '', description: '', status: 'Activo' };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  focusInput() {
    console.log('Navegando al formulario...');
  }
}