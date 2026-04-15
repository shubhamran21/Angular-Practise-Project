import { NgFor, NgIf } from '@angular/common';
import {Component} from '@angular/core';

@Component({
    selector:'directive-app',
    imports:[NgFor, NgIf ],
    templateUrl:'./directive.component.html'
})

export class DirectiveComponent{
    students = [
        {name:'John', age: 20},
        {name:'Doe', age: 22},
        {name:'Smith', age: 25},
        {name:'Alex', age: 30},
        {name:'Jane', age: 35},
    ];

    show: number = 0;
    showHeadings(){
        this.show++;
        if(this.show > 2){
            this.show = 0;
        }
    }


}