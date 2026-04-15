import { Routes } from '@angular/router';
import { SignUpComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';
import { TodoComponent } from './todoList/todo.component';
import { DirectiveComponent } from './directive/directive.component';
import { CounterComponent } from './counterApp/counter.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ProfileComponent } from './profile/profile.component';
import { UserComponent } from './user/user.component';
import { UserformComponent } from './userform/userform.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignUpComponent },
  { path: 'todo', component: TodoComponent },
  { path: 'directives', component: DirectiveComponent },
  { path: 'counter', component: CounterComponent },
  { path: 'login/profile', component: ProfileComponent },
  { path: 'user', component: UserComponent },
  { path: 'user/:id/:name/:age/:email/:address', component: UserComponent },
  { path: 'userform', component: UserformComponent },
  { path: '**', component: PageNotFoundComponent },
];
