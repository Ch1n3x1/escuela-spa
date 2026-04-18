import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roleFormat',
  standalone: true
})
export class RoleFormatPipe implements PipeTransform {
  // El método transform recibe el valor original y devuelve el valor "maquillado"
  transform(value: string): string {
    if (!value) return '';
    
    switch (value.toLowerCase()) {
      case 'admin': 
        return '👑 Administrador del Sistema';
      case 'profesor': 
        return '👨‍🏫 Docente Asignado';
      case 'estudiante': 
        return '🎓 Estudiante Regular';
      default: 
        return '👤 Usuario Estándar';
    }
  }
}