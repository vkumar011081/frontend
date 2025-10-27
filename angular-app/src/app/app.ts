import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('angular-app');
  protected readonly title = 'angular-app';
  fullName = 'Venkatesa Kumsr kasi';

  imageUrl = 'https://picsum.photos/200';
  imageAlt = 'Random Image';

  getFullName() {
    return this.fullName;
  }

  user: any = null;

  ngOnInit() {
    this.user = { 
      name: 'venkatesa', 
      age: 26 
    };
  }

  clickCounter: number = 0;

  increaseCounter() {
    this.clickCounter++;
  }

  decreaseCounter() {
    this.clickCounter--;
  }
}
