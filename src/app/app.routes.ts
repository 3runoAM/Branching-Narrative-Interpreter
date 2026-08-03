import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';
import { ListStoriesPage } from '../pages/story/list-stories/list-stories';

export const routes: Routes = [
  {
    path: '',
    component: RootComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'stories',
        component: ListStoriesPage,
      },
    ],
  },
];
