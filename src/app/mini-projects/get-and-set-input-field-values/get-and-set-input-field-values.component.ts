import { Component } from '@angular/core';

@Component({
  selector: 'app-get-and-set-input-field-values',
  imports: [],
  templateUrl: './get-and-set-input-field-values.component.html',
  styleUrl: './get-and-set-input-field-values.component.css'
})
export class GetAndSetInputFieldValuesComponent {
  username="";
  getUserName(e:Event){
    this.username = (e.target as HTMLInputElement).value;
  }
  setUserName(){
    this.username = "hello";
  }
  getUserNameWithTemplate(val:string){
    this.username = val;
    console.log(val);
  }
}
