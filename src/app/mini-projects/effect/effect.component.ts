import { Component, signal, effect, computed } from '@angular/core';

@Component({
  selector: 'app-effect',
  imports: [],
  templateUrl: './effect.component.html',
  styleUrl: './effect.component.css'
})
export class EffectComponent {
  userName=signal("yarden");
  count = signal(0);
  displayHeading = false;
  logUserName = effect(() => {
    // console.log(this.userName());
    console.log(this.count());
    if(this.count() == 2){
      this.displayHeading = true;
      setTimeout(() => {
        this.displayHeading = false;
      }, 2000);
    }
      
    else
      this.displayHeading = false;
  })
  
}
