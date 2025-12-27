import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directivs-learn',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './directivs-learn.component.html',
  styleUrl: './directivs-learn.component.css'
})
export class DirectivsLearnComponent {
  /*ngIf directive tutorial*/
  /*-----------------------*/
  // show = false;
  // block = 1;
  // login = true;
  // toggle(){
  //   this.show = !this.show;
  // }
  // updateBlockVal(){
  //   this.block++;
  // }
  // loginToggle(){
  //   this.login = !this.login;
  // }

  /*ngFor directive tutorial*/
  /*------------------------*/
  // students = ["yarden", "yoav", "yali", "ohad", "liam"];
  // studentData=[
  //   {
  //   name:"yarden",
  //   age:20,
  //   email:"yarden.test"
  // },
  // {
  //   name:"yoav",
  //   age:20,
  //   email:"yoav.test"
  // },
  // {
  //   name:"yali",
  //   age:20,
  //   email:"yali.test"
  // },
  // {
  //   name:"ohad",
  //   age:20,
  //   email:"ohad.test"
  // },
  // {
  //   name:"lian",
  //   age:20,
  //   email:"liam.test"
  // }
  // ]

  /*ngSwitch directive tutorial*/
  /*------------------------*/
  color = "";
  changeColor(color:string){
    this.color = color;
  }

}
