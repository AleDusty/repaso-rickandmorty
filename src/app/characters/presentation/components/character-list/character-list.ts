import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';
import { CharacterService } from '../../../application/character.service';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, MatGridListModule, MatCardModule, MatButtonModule, TranslateModule], // <--- ESTE DEBE ESTAR
  templateUrl: './character-list.html',
  styleUrl: './character-list.css'
})
export class CharacterList implements OnInit {
  public characterService = inject(CharacterService);
  ngOnInit(): void { this.characterService.loadCharacters(); }
}
