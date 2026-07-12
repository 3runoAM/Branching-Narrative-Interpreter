import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';


export const routes: Routes = [
  {
    path: '',
    component: RootComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      }
    ]
  },
];
