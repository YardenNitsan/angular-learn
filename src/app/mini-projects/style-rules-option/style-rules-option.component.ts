import { Component } from '@angular/core';
import { ProfileComponent } from './profile/profile.component';
import { UserComponent } from './user/user.component';

@Component({
  selector: 'app-style-rules-option',
  imports: [ProfileComponent, UserComponent],
  templateUrl: './style-rules-option.component.html',
  styleUrl: './style-rules-option.component.css'
})
export class StyleRulesOptionComponent {

}
