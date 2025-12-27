import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css'
})
export class SignalsComponent {
  // data=100; 
  count = signal(10);

  constructor(){
    effect(() => {
      console.log(this.count());
    });
  }
  updateValue(value:string){
    // this.data=200;
    if(value == 'd')
      this.count.set(this.count()-1)
    if(value == 'i')
      this.count.set(this.count()+1);
  }
}
