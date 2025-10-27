import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { CarService } from '../car.service';

@Component({
  selector: 'app-list',
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit {

  //@Input() cars: any[] = [];

  cars: any[] = [];

  constructor(private carService: CarService) {}
  
  ngOnInit(): void {
    this.carService.cars$.subscribe(cars => {
      this.cars = cars;
      //console.log('Cars received in List component:', cars);
    });
  }
  //console.log('Cars received in List component:', cars);
}

