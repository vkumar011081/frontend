import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css'
})
export class Pipes {

  title: string = "Hello World Slice Pipe";
  toDate: Date = new Date();

  items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  price: number = 1234.56;
}
