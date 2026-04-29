import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CharacterAssembler } from '../infrastructure/persistence/character.assembler';
import { CharacterResource } from '../infrastructure/persistence/character.resource';
import { Character } from '../domain/model/character.entity';
import { map } from 'rxjs';

// Definimos la forma de la respuesta de la API para que TS no llore
interface RickAndMortyResponse {
  results: CharacterResource[];
}

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private http = inject(HttpClient);
  public characters = signal<Character[]>([]);

  loadCharacters(): void {
    // Especificamos la interfaz en el .get<...>
    this.http.get<RickAndMortyResponse>('https://rickandmortyapi.com/api/character')
      .pipe(
        map((resp: RickAndMortyResponse) =>
          resp.results.map(r => CharacterAssembler.toEntityFromResource(r))
        )
      )
      .subscribe({
        next: (data) => this.characters.set(data),
        error: (err) => console.error('Error cargando personajes:', err)
      });
  }
}
