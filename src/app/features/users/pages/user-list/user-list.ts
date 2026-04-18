import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Importante para el formulario
import { UserService } from '../../services/user';
import { RoleFormatPipe } from '../../../../shared/pipes/role-format-pipe'; // <-- Nuestro pipe

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RoleFormatPipe],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  private userService = inject(UserService);

  // Variables para el formulario de CRUD
  newUser = { email: '', password: '', role: 'estudiante' };
  editingId: number | null = null;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => this.users = data);
  }

  saveUser() {
    if (this.editingId) {
      this.userService.updateUser(this.editingId, this.newUser).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    } else {
      this.userService.addUser(this.newUser).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  editUser(user: any) {
    this.editingId = user.id;
    this.newUser = { email: user.email, password: user.password, role: user.role };
  }

  deleteUser(id: number) {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }

  resetForm() {
    this.newUser = { email: '', password: '', role: 'estudiante' };
    this.editingId = null;
  }
}