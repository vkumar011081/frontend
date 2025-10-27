import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarService {
 
  constructor() { }

  private carsSubject = new BehaviorSubject<any[]>([]);
  cars$ = this.carsSubject.asObservable();

  addCar(car: any) {
    // Logic to add car
    console.log('Car added:', car);
    const currentCars = this.carsSubject.getValue();
    const updatedCars = [...currentCars, car];
    this.carsSubject.next(updatedCars);

  }
}
