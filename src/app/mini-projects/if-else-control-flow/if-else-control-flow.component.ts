import { Component } from '@angular/core';

@Component({
  selector: 'app-if-else-control-flow',
  imports: [],
  templateUrl: './if-else-control-flow.component.html',
  styleUrl: './if-else-control-flow.component.css'
})
export class IfElseControlFlowComponent {
  display = true;
  val=10;
  displayOneDiv=true;
  hide(){
    this.display = false;
  }
  show(){
    this.display = true;
  }
  toggle(){
    this.display = !this.display;
  }
  toggleDivs(){
    this.displayOneDiv = !this.displayOneDiv;
  }
}
