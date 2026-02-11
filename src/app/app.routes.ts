import { Routes } from '@angular/router';
import { About } from '../dashboard/about/about';
import { Contactus } from '../dashboard/contactus/contactus';
import { Home } from '../dashboard/home/home';
 

export const routes: Routes = [
    {
         path: 'about', component: About 
    },
    {
        path: 'contactus', component:Contactus
    },
    {
        path:'home', component:Home
    },
];
