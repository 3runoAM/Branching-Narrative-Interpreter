import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';
import { CreateStoryPage } from '../pages/create-story/create-story-page';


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
        path: 'createStory',
        component: CreateStoryPage,
      },
    ],
  },
];
