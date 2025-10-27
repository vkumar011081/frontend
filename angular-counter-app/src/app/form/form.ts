import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarService } from '../car.service';

@Component({
  selector: 'app-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  //carName: string = "";
  //carModel: string = "";
  car = {
    "carName": "",
    "carModel": ""
  };

  //@Output() carAdded = new EventEmitter<any>();

  constructor(private carService: CarService) {}

  onSubmit() {
    console.log(`Car Name: ${this.car.carName}, Car Model: ${this.car.carModel}`);
    //sending the value outside the form
    this.carService.addCar(this.car);

  //  this.carAdded.emit(this.car);
    //this.carModel = "";
    //this.carName = "";
    this.car = {
      "carName": "",
      "carModel": ""
    };
  }
}
