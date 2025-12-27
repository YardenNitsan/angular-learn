import { Routes } from '@angular/router';
import { LoginInnerComponentComponent } from './login-inner-component/login-inner-component.component';
import { AboutInnerComponentComponent } from './about-inner-component/about-inner-component.component';
import { ContactInnerComponentComponent } from './contact-inner-component/contact-inner-component.component';

export const BASIC_ROUTING_ROUTES: Routes = [
    {path: 'login', component: LoginInnerComponentComponent} ,
    {path: 'about', component: AboutInnerComponentComponent},
    {path: 'contact', component: ContactInnerComponentComponent}
];
