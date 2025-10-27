import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {

  @Input() count: number = 0;
  @Output() changeCount = new EventEmitter<number>();

  increment(): void {
    this.count++;
    this.changeCount.emit(this.count);
  }

  decrement(): void {
    this.count--;
    this.changeCount.emit(this.count);
  }
}
