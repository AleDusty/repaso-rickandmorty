export interface CharacterResource {
  id: number; name: string; species: string; status: string; gender: string;
  origin: { name: string }; location: { name: string }; image: string; url: string;
}
