import { Component, computed, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-computed-signals',
  imports: [],
  templateUrl: './computed-signals.component.html',
  styleUrl: './computed-signals.component.css'
})
export class ComputedSignalsComponent {
  // data = computed(() => 20);
  // count = signal(20);
  x = signal(20);
  y = signal(30);
  z = computed(() => this.x() + this.y()); 
  updateValue(){
    console.log(this.z());
    this.x.set(100); 
    console.log(this.z());
  }
  updateXValue(){
    this.x.set(1000);
    console.log(this.x());
  }
}
