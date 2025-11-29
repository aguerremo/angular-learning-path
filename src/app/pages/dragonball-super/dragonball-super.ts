import { Character } from './../../interfaces/character.interfaces';
import { Component, inject, input, output, signal } from '@angular/core';
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { DragonBallService } from '../../services/dragonball.services';


@Component({
  selector: 'app-dragonball-super',
  imports: [CharacterList, CharacterAdd],
  templateUrl: './dragonball-super.html',
  styleUrl: '../../app.css',
})


export class DragonBallSuper {
  public dragonballService = inject(DragonBallService)
  }

