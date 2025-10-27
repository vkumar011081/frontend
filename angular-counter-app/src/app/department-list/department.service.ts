import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Department } from './department.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  
  private apiUrl = 'http://localhost:8080/tutorial';

  constructor(private http: HttpClient) { }

  departments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiUrl}/departments`);
  }

  departmentById(deptId: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/departments/${deptId}`);
  }
}
