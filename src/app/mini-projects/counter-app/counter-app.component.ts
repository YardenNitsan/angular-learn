import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-app',
  imports: [],
  templateUrl: './counter-app.component.html',
  styleUrl: './counter-app.component.css'
})
export class CounterAppComponent {
  counter = 0;
  handleCounter(val:string){
    if(val == "d" && this.counter > 0){
      this.counter--
    } else if(val == "i"){
      this.counter++
    }else{
      this.counter = 0;
    }
  }
}
