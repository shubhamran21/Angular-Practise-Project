import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  id: number = 0;
  userName: null | string = '';
  age: number = 0;
  email: string = '';
  address: null |  string = '';

  constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      this.userName = params['name'];
      this.age = params['age'];
      this.email = params['email'];
      this.address = params['address'];
    });
  }
}
