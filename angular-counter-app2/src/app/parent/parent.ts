import { Component } from '@angular/core';
import { Child } from "../child/child";

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {

  parentCount: number = 0;

  handleChangeCount(newCount: number): void {
    this.parentCount = newCount;
  }

  resetCount(): void {
    this.parentCount = 0;
  }
}
