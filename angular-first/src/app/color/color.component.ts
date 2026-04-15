import { Component } from '@angular/core';

@Component({
  selector: 'app-color',
  imports: [],
  templateUrl: './color.component.html',
  styleUrl: './color.component.css'
})
export class ColorComponent {
    n:number = 0;
    handleColor(val: number){
      this.n = val;
          }  
          inputColorHandler(event:Event){
            this.n = parseInt((event.target as HTMLInputElement).value);
          }

          DisplayDiv : boolean = true;
          // Display : boolean = false;
          toggle(){
            this.DisplayDiv = !this.DisplayDiv;
          }
}
