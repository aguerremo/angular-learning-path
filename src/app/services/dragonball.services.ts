import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interfaces';

function loadFromLocalStorage(): Character[] {
  const characters = localStorage.getItem('characters')

  return characters ? JSON.parse(characters):[]
}

@Injectable({providedIn: 'root'})
export class DragonBallService {
  characters = signal<Character[]>(
    loadFromLocalStorage()
  )

  saveToLocalStorage = effect( () => {
    localStorage.setItem('characters', JSON.stringify(this.characters())) //JSON.stringify para convertirlo a string ya que localStorage tiene que ser string
  })


  addCharacter(character: Character){
    this.characters.update(characters => [...characters, character])
  }

}
