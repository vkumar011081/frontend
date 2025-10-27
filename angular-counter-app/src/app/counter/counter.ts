import { CommonModule } from '@angular/common';
import { Component, Signal, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [CommonModule, FormsModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  
  showMe = true;

  applyClass = false;

  count= signal(0);

  doubleCount: Signal<number> = computed(()=> this.count() * 2) ;

  movies = [
    { title: 'Inception', director: 'Christopher Nolan', year: 2010 },
    { title: 'The Matrix', director: 'The Wachowskis', year: 1999 },
    { title: 'Interstellar', director: 'Christopher Nolan', year: 2014 } 
    ];

  fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

  incrementCount() {
    //this.count++;
    this.count.set(this.count()+1);
  }

  decrementCount() {
    // if(this.count >= 0) {
    //   this.count--;
    // }

    if(this.count() > 0) {
      this.count.set(this.count() - 1);
    }
    
  }
}
