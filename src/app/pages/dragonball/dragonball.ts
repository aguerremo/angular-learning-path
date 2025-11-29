import { Component, signal } from '@angular/core';

interface Character {
  id:number;
  name:string;
  power:number;
}

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball.html',
  styleUrl: '../../app.css',
})



export class DragonBall {

  name = signal('')
  power = signal(0)

  characters = signal<Character[]>([
    {id:1, name:'Goku', power:9001},
    {id:2, name:'Vegetta', power:8000},
    {id:3, name:'Picolo', power:4000},
  ])

  addCharacter(){
    if (!this.name() || !this.power() || this.power() <= 0) {
      return alert('Error en la creación')
    } else {

    }
    console.log(this.name() + ' ' + this.power())
  }

}
