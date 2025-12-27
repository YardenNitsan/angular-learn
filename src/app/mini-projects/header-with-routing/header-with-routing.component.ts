import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HeaderInnerComponent } from './header-inner/header-inner.component';

@Component({
  selector: 'app-header-with-routing',
  imports: [RouterOutlet, RouterLink, HeaderInnerComponent],
  templateUrl: './header-with-routing.component.html',
  styleUrl: './header-with-routing.component.css'
})
export class HeaderWithRoutingComponent {

}
