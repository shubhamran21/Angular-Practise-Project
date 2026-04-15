import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserformComponent } from '../userform/userform.component';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  userData = [
    {
      id: 1,
      name: 'John',
      age: 25,
      email: 'John@gmail.com',
      address: 'New York',
    },
    {
      id: 2,
      name: 'Smith',
      age: 30,
      email: 'Smith@gmail.com',
      address: 'New York',
    },
    {
      id: 3,
      name: 'David',
      age: 35,
      email: 'David@gmail.com',
      address: 'New York',
    },
    {
      id: 4,
      name: 'Sam',
      age: 40,
      email: 'Sam@gmail.com',
      address: 'New York',
    },
    {
      id: 5,
      name: 'Peter',
      age: 45,
      email: 'Peter@gmail.com',
      address: 'New York',
    },
  ];
}
