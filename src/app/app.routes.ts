import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';
import { ListStoriesPage } from '../pages/story/list-stories/list-stories';
import { StoryFormComponent } from '../pages/story/story-form/story-form';
import { StoryDetailsPage } from '../pages/story/story-details/story-details-page';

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
            {
                path: 'stories/form',
                component: StoryFormComponent,
            },
            {
                path: 'stories/form/:storyId',
                component: StoryFormComponent,
            },
            {
                path: 'stories/:storyId',
                component: StoryDetailsPage,
            },
        ],
    },
];
