import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  counter = 10
  counterSignal = signal(10)

  increaseBy(value:number) {
    this.counter += value
    this.counterSignal.update((c) => c + value)
  }

   decreaseBy(value:number) {
    this.counter -= value
    this.counterSignal.update((c) => c - value)

  }

  resetCounter(){
    this.counter = 10
    this.counterSignal.set(10)
  }

}
