/** @author Manuel Alejandro Molina Vásquez */
export class Character {
  constructor(
    public id: number, public name: string, public species: string,
    public status: string, public gender: string, public origin: string,
    public location: string, public imageUrl: string, public infoUrl: string
  ) {}
}
