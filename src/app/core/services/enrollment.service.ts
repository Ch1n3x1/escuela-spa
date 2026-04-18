import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private enrolledCourses = signal<any[]>([]);

  constructor() {
    // Recuperar del storage al abrir la app
    const saved = localStorage.getItem('myEnrollments');
    if (saved) this.enrolledCourses.set(JSON.parse(saved));

    // GUARDADO AUTOMÁTICO: Cada vez que el signal cambie, se guarda solo
    effect(() => {
      localStorage.setItem('myEnrollments', JSON.stringify(this.enrolledCourses()));
    });
  }

  getEnrolledCourses() {
    return this.enrolledCourses;
  }

  enroll(course: any) {
    const current = this.enrolledCourses();
    if (!current.find(c => c.id === course.id)) {
      this.enrolledCourses.set([...current, course]);
    }
  }

  disenroll(id: number) {
    this.enrolledCourses.set(this.enrolledCourses().filter(c => c.id !== id));
  }
}