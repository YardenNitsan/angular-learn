import { Component } from '@angular/core';

@Component({
  selector: 'app-click-input-focus-blur-events',
  imports: [],
  templateUrl: './click-input-focus-blur-events.component.html',
  styleUrl: './click-input-focus-blur-events.component.css'
})
export class ClickInputFocusBlurEventsComponent {
  handleEvent(event:Event){
    console.log("function called!", event.type);
    console.log("function called!", (event.target as HTMLInputElement).className)
  }
}
