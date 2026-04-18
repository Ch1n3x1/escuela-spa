import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appStatusColor]',
  standalone: true
})
export class StatusColorDirective implements OnInit {
  // Recibimos el estado (Activo o Inactivo) desde el HTML
  @Input('appStatusColor') status: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    // Si es activo pintamos de verde, si no, de rojo
    const color = this.status.toLowerCase() === 'activo' ? '#28a745' : '#dc3545';
    
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
    this.renderer.setStyle(this.el.nativeElement, 'font-weight', 'bold');
  }
}