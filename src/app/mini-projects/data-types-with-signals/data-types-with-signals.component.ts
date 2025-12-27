import { Component, signal,Signal, computed, WritableSignal} from '@angular/core';

@Component({
  selector: 'app-data-types-with-signals',
  imports: [],
  templateUrl: './data-types-with-signals.component.html',
  styleUrl: './data-types-with-signals.component.css'
})
export class DataTypesWithSignalsComponent {
  // data = signal<number| string>(10);
  // data:WritableSignal<number | string> = signal(10);

  data:WritableSignal<number> = signal(10);
  count: Signal<number>=computed(() => this.data()*2);

  updateValue(){
    this.data.set(20);
    this.data.update(val=>val+1)
    console.log(this.count());
  }
}
