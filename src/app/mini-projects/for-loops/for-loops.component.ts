import { Component } from '@angular/core';

@Component({
  selector: 'app-for-loops',
  imports: [],
  templateUrl: './for-loops.component.html',
  styleUrl: './for-loops.component.css'
})
export class ForLoopsComponent {
  users = ['yarden', 'yali', 'ohad', 'daniel', 'noya'];  
  students = [
    {name: 'yarden', age:20, email: 'yarden@test.com'},
    {name: 'yali', age:21, email: 'yali@test.com'},
    {name: 'ohad', age:19, email: 'ohad@test.com'},
    {name: 'daniel', age:18, email: 'daniel@test.com'},
    {name: 'noya', age:22, email: 'noya@test.com'}
  ]
  getName(name:string){
    console.log(name)
  }
}
