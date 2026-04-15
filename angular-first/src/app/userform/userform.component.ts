import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormBuilder,
} from '@angular/forms';
// import { maxLength } from 'node:buffer';

@Component({
  selector: 'app-userform',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './userform.component.html',
  styleUrl: './userform.component.css',
})
export class UserformComponent {
  // Receive data from parent to child
  @Input() user: string = '';
  // ----- parent to child END ----- //

  // Passing Data Child to Parent
  @Output() getStudents = new EventEmitter();
  studentArray = ['jaggu', 'sallu', 'akki', 'baba', 'chintu'];
  loadData() {
    this.getStudents.emit(this.studentArray);
  }
  // Passing Data Child to Parent END

  // ----- Form Group with Reactive Forms ----- //
  // Strongly Typed Form Group
  // userForm: FormGroup = new FormGroup({
  //   userName: new FormControl<string>('', [Validators.required]),
  //   password: new FormControl<string>('', [
  //     Validators.required,
  //     Validators.minLength(5),
  //   ]),
  //   email: new FormControl<string>('', [
  //     Validators.required,
  //     Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/),
  //   ]),
  // });
  // // Getter methods for easy access in the template
  // get name(): FormControl {
  //   return this.userForm.get('userName') as FormControl;
  // }
  // get password(): FormControl {
  //   return this.userForm.get('password') as FormControl;
  // }
  // get email(): FormControl {
  //   return this.userForm.get('email') as FormControl;
  // }
  // // Form Submission
  // onSubmit(): void {
  //   if (this.userForm.invalid) {
  //     this.userForm.markAllAsTouched(); // Trigger validation messages
  //     return;
  //   }
  //   console.log('Form Data:', this.userForm.value);
  // }

  // ----- form group with form builder -----

  userForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      userName: ['', Validators.required],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(10),
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
          ),
        ],
      ],
    });
  }

  get userNameControl() {
    return this.userForm.get('userName');
  }

  get passwordControl() {
    return this.userForm.get('password');
  }

  get emailControl() {
    return this.userForm.get('email');
  }
  onSubmit() {
    if (this.userForm?.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    console.log(this.userForm.value);
    alert('form Submited Successfully');
  }
}
