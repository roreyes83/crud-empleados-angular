import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import  { Employee } from '../../models/employee.model';
import { Subscription, filter } from 'rxjs';
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList  implements OnInit, OnDestroy{
  employees: Employee[] = [];
  loading: boolean = false;
  private routerSubscription?: Subscription;
  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) { 
    
  }

  ngOnInit(): void {
    this.loadEmployees();
    // Escuchar eventos de navegación
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.router.url === '/employees') {
          this.loadEmployees();
        }
      });
  }

  ngOnDestroy(): void {
    // Limpiar la suscripción al destruir el componente
    this.routerSubscription?.unsubscribe();
  }
  
  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading employees:', error);
        this.loading = false;
      }
    });
  }

  deleteEmployee(id: number): void {
    if (confirm('¿Está seguro de eliminar este empleado?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.loadEmployees();
        },
        error: (error) => {
          console.error('Error deleting employee:', error);
        }
      });
    }
  }

  editEmployee(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  addEmployee(): void {
    this.router.navigate(['/employees/new']);
  }

}
