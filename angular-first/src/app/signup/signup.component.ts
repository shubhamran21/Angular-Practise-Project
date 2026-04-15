import { Component, effect, signal } from "@angular/core";

@Component({
    selector:"signup-app",
    templateUrl:"./signup.component.html"
})

export class SignUpComponent{
    userName = signal("Johnny");
    count = signal(0);  
    displayHeading = false;
    constructor(){
        effect(()=>{
            if(this.count() == 2){
                this.displayHeading = true;
                console.log(this.userName())}
            }
        )
    }

    // users = []
    users = ['John', 'Doe', 'Jane', 'Doe', 'Johnny', 'Bravo', 'Depp', 'Walker'];

}