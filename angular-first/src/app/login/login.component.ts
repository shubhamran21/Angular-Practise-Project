import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'login-app',
  imports:[],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  constructor(private router:Router){}
    gotoProfile(){
      this.router.navigate(['login/profile'], {queryParams: {name: 'Johnny'}});
    }
    name: string = "";
    displayName: string = "";
    email: string = "";

    getName(event:Event){
      // console.log((event.target as HTMLInputElement).value);
      this.name = (event.target as HTMLInputElement).value;
    }

    showName(){
      this.displayName = this.name;
    }
    setName(){
      this.name = "John";
    }

    getEmail(val: string){
      this.email = val;
      console.log(val);
    }
    setEmail(){
      this.email = "demo@gmail.com"
    }
}
