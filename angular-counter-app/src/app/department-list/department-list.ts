import { Component, OnInit } from '@angular/core';
import { Department } from './department.model';
import { DepartmentService } from './department.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-department-list',
  imports: [CommonModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentList implements OnInit {

  departments: Department[] = [];
  errorMessage: string = '';
  
  constructor(private departmentService: DepartmentService) { }

  ngOnInit(): void {
    // Fetch all departments on component initialization
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.departmentService.departments().subscribe( {
      next: (data) => {
        this.departments = data;
      }, 
      error: (error) => {
        this.errorMessage = 'Failed to load departments';
        console.error('Error fetching departments:', error);
      },
      complete: () => console.log('Department fetch operation completed')
    });
  }
}
