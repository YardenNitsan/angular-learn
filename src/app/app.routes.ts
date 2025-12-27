import { Routes } from '@angular/router';
import { BASIC_ROUTING_ROUTES } from './mini-projects/basic-routing/basic-routing.routes';
import { BasicRoutingComponent } from './mini-projects/basic-routing/basic-routing.component';
import { HeaderWithRoutingComponent } from './mini-projects/header-with-routing/header-with-routing.component';
import { HEADER_WITH_ROUTES } from './mini-projects/header-with-routing/header-with-routing.routes';

export const routes: Routes = [
    // {
    //     //basic-routing project
    //     path: 'basic-routing',
    //     component: BasicRoutingComponent,
    //     children: BASIC_ROUTING_ROUTES,
    // },
    {
        //header-with-routing project
        path: '',
        component: HeaderWithRoutingComponent,
        children: HEADER_WITH_ROUTES,
    }
];
