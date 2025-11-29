import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page.component.html',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.component.html.html',
  styleUrl: '../../../app.css',
})
export class HeroPageComponentHtml {
  nameSignal = signal("Ironman")
  ageSignal = signal(45)

  heroDescription = computed(() => {
    const desciption = `${this.nameSignal()} - ${this.ageSignal()}`
    return desciption
  })

  capitalizedName = computed(() =>  this.nameSignal().toUpperCase())

  changeHero() {
    this.nameSignal.update((n) => 'Spiderman')
    this.ageSignal.update((a) => 22)
  }

  resetForm(){
    this.nameSignal.set('Ironman')
    this.ageSignal.set(45)
  }

  changeAge() {
    this.ageSignal.set(60)
  }




}
