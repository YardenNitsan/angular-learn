import { Routes } from '@angular/router';
import { LoginInnerComponentComponent } from './login-inner-component/login-inner-component.component';
import { AboutInnerComponentComponent } from './about-inner-component/about-inner-component.component';
import { ContactInnerComponentComponent } from './contact-inner-component/contact-inner-component.component';
import { HomeInnerComponent } from './home-inner/home-inner.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';

export const HEADER_WITH_ROUTES: Routes = [
    {path: 'login', component: LoginInnerComponentComponent} ,
    {path: 'about', component: AboutInnerComponentComponent},
    {path: 'contact', component: ContactInnerComponentComponent},
    {path: '', component: HomeInnerComponent},
    {path: 'user/:id/:name', component: UserComponent},
    {path: '**', component: PageNotFoundComponent},
    
];
