import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'todo-app',
  imports: [FormsModule],
  templateUrl: './todo.component.html',
  
})

export class TodoComponent {
  task : string = '';
  taskList: { id: number; task: string }[] = [];
//   taskId : number = 0;

  addTask(){
    this.taskList.push({
        id: this.taskList.length + 1,
        task : this.task,
    })
    this.task='';
  }

  deleteTask(taskId: number){
    this.taskList = this.taskList.filter((task) => (task.id) != taskId )
    console.log(this.taskList)
  }
}


