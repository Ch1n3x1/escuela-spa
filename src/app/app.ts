import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent], 
  templateUrl: './app.html', 
  // (Deja el styleUrls si lo tenías)
})
// 👇 ¡Esta es la línea clave que debemos cambiar!
export class App {
  title = 'escuela-spa';
}