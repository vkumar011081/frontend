import { Component, DoCheck, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from "./counter/counter";
import { CustomDirective } from './custom-directive/custom-directive';
import { Pipes } from './pipes/pipes';
import { Form } from './form/form';
import { List } from './list/list';
import { Child } from './child/child';
import { FormsModule } from '@angular/forms';
import { consumerMarkDirty } from '@angular/core/primitives/signals';
import { DepartmentList } from './department-list/department-list';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Counter, CustomDirective, Pipes, Form, List, Child, FormsModule, 
    DepartmentList
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, DoCheck{
  protected readonly title = signal('angular-counter-app');

  items = [ 
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' }, 
    { id: 4, name: 'Item 4' },
    { id: 5, name: 'Item 5' }
  ]; 

  titleChange = "";

  // cars: any[] = [];
  // onCarAdded(car: any) {
  //   console.log('Car added in App component:', car);

  //   this.cars.push(car);
  //   console.log('Updated cars list in App component:', this.cars);
  // }

  message = "";
  titleDoCheck = "";

  ngOnInit(): void {
    this.message = "Welcome to Angular Application!";
  }

  ngDoCheck(): void {
    //this.titleDoCheck = this.title();
    console.log('DoCheck - Title is:', this.titleDoCheck);

  }
}
