import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [], // El footer no necesita módulos de Material
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {}
