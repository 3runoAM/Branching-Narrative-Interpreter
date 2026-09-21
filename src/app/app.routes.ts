import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';
import { ListStoriesPage } from '../pages/story/list-stories/list-stories';
import { StoryFormComponent } from '../pages/story/story-form/story-form';
import { StoryDetailsPage } from '../pages/story/story-details/story-details-page';
import { ListParagraph } from '../pages/story/list-paragraph/list-paragraph';
import { ListOrphanChoices } from '../pages/story/list-orphan-choices/list-orphan-choices';
import { ParagraphForm } from '../pages/paragraph/paragraph-form/paragraph-form';
import { ParagraphDetails } from '../pages/paragraph/paragraph-details/paragraph-details';
import { ListItems } from '../pages/story/list-items/list-items';
import { ItemDetails } from '../pages/item/item-details/items-details';
import { ItemForm } from '../pages/item/item-form/item-form';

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
                children: [
                    {
                        path: '',
                        redirectTo: 'all',
                        pathMatch: 'full',
                    },
                    {
                        path: 'all',
                        component: ListParagraph,
                    },
                    {
                        path: 'orphan',
                        component: ListOrphanChoices,
                    },
                    {
                        path: 'items',
                        component: ListItems,
                    },
                ],
            },
            {
                path: 'paragraph/form',
                component: ParagraphForm,
            },
            {
                path: 'paragraph/form/:paragraphId',
                component: ParagraphForm,
            },
            {
                path: 'paragraph/details/:paragraphId',
                component: ParagraphDetails,
            },
            {
                path: 'item/details/:itemId',
                component: ItemDetails,
            },
            {
                path: 'item/form',
                component: ItemForm,
            },
            {
                path: 'item/form/:itemId',
                component: ItemForm,
            },
        ],
    },
];
