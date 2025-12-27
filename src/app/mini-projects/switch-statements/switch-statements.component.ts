import { Component } from '@angular/core';

@Component({
  selector: 'app-switch-statements',
  imports: [],
  templateUrl: './switch-statements.component.html',
  styleUrl: './switch-statements.component.css'
})
export class SwitchStatementsComponent {
  color='orange';
  handleColor(val:string){
    this.color=val;
  }
  handleInputColor(event:Event){
    this.color = (event.target as HTMLInputElement).value;
  }
  handleColorButton(color:string){
    this.color = color;
  }
}
