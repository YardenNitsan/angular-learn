import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-style',
  imports: [],
  templateUrl: './dynamic-style.component.html',
  styleUrl: './dynamic-style.component.css'
})
export class DynamicStyleComponent {
  color = "green";
  fontSizeNormal = "30px";
  fontSizeBig ="60px";
  size = 60;
  zoom = true;
  zoomToggle(){
    this.zoom = !this.zoom;
  }
}
