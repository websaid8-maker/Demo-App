import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { About } from './page/about/about';
import { Services } from './page/services/services';
import { Portfolio } from './page/portfolio/portfolio';
import { Contact } from './page/contact/contact';

export const routes: Routes = [
    {
        path:'',
        component: Home
    },{
        path:'about',
        component:About
    },{
        path:'services',
        component:Services
    },{
        path:'portfolio',
        component:Portfolio,
    },{
        path:'contact',
        component:Contact,
    },{
        path:'**',
        redirectTo:''
    }
];
