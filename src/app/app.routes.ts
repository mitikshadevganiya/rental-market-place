import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Explore } from './explore/explore';
import { HowItWorksComponent } from './how-it-works/how-it-works';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"how-it-works",
        component:HowItWorksComponent
    },
    {
        path:"category/electronics",
        loadComponent: ()=>
            import('./electronics/electronics')
                .then(m => m.Electronics)
    },
    {
        path:"category/furniture",
        loadComponent: ()=>
            import('./furniture/furniture')
                .then(m => m.Furniture)
    },
    {
        path:"category/fashion",
        loadComponent: ()=>
            import('./fashion/fashion')
                .then(m => m.Fashion)
    }
];
