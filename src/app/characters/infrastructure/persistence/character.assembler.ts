import { Character } from '../../domain/model/character.entity';
import { CharacterResource } from './character.resource';

export class CharacterAssembler {
  static toEntityFromResource(res: CharacterResource): Character {
    return new Character(res.id, res.name, res.species, res.status, res.gender, res.origin.name, res.location.name, res.image, res.url);
  }
}
