import {Component} from "@angular/core";

@Component({
    'selector': 'counter-app',
    'styleUrl':'./counter.component.css',
    'templateUrl':'./counter.component.html',
})

export class CounterComponent{
     counterValue:number = 0;
counterHandler(value: string){
    if(value=='minus'){
        if(this.counterValue > 0){

            this.counterValue = this.counterValue-1;
        }
    }else if(value=='plus'){
        this.counterValue = this.counterValue+1;
    }else{
        this.counterValue = this.counterValue=0;
    }
}
}