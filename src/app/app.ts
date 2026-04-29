import { Component, inject } from '@angular/core';
import { Toolbar } from './shared/presentation/components/toolbar/toolbar';
import { Footer } from './shared/presentation/components/footer/footer';
import { CharacterList } from './characters/presentation/components/character-list/character-list';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Toolbar, Footer, CharacterList],

  templateUrl: './app.html',

  styleUrl: './app.css'
})
export class AppComponent {
  private translate = inject(TranslateService);
  constructor() {
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }
}
