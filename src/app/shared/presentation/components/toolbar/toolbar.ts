import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { TranslateService, TranslateModule } from '@ngx-translate/core'; // <--- Importa TranslateModule

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonToggleModule, TranslateModule], // <--- Agrégalo aquí
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css'
})
export class Toolbar {
  // Inyectamos el servicio para usarlo en el HTML
  public translate = inject(TranslateService);

  // Método para cambiar el idioma
  changeLanguage(lang: string) {
    this.translate.use(lang);
  }
}
