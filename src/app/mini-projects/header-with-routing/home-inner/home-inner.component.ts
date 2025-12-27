import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-inner',
  imports: [RouterLink],
  templateUrl: './home-inner.component.html',
  styleUrl: './home-inner.component.css'
})
export class HomeInnerComponent {
  users = [
    {
      id:'1',
      name:"yarden",
      age: 20
    },
    {
      id:'2',
      name:"yali",
      age: 20
    },
    {
      id:'3',
      name:"ohad",
      age: 20
    },
    {
      id:'4',
      name:"nitsan",
      age: 20
    },
    {
      id:'5',
      name:"h",
      age: 20
    }
  ]
}
