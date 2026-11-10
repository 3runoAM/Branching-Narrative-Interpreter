import { Routes } from '@angular/router';
import { RootComponent } from '../pages/root/root.component';
import { HomeComponent } from '../pages/home/HomeComponent';
import { ListStoriesPage } from '../pages/story/list-stories/list-stories';
import { StoryFormComponent } from '../pages/story/story-form/story-form';
import { StoryDetailsPage } from '../pages/story/story-details/story-details-page';
import { ListParagraph } from '../pages/paragraph/list-paragraph/list-paragraph';
import { ListOrphanChoices } from '../pages/story/list-orphan-choices/list-orphan-choices';
import { ParagraphForm } from '../pages/paragraph/paragraph-form/paragraph-form';
import { ParagraphDetails } from '../pages/paragraph/paragraph-details/paragraph-details';
import { ListItems } from '../pages/item/list-items/list-items';
import { ItemDetails } from '../pages/item/item-details/items-details';
import { ItemForm } from '../pages/item/item-form/item-form';
import { authGuard } from '../guards/authentication-guard';
import { LoginComponent } from '../pages/login/login-component/login-component';
import { ListAttributes } from '../pages/attribute/list-attributes/list-attributes';
import { AttributeDetails } from '../pages/attribute/attribute-details/attribute-details';
import { AttributeForm } from '../pages/attribute/attribute-form/attribute-form';
import { ListEnemies } from '../pages/enemy/list-enemies/list-enemies';
import { EnemyDetails } from '../pages/enemy/enemy-details/enemy-details';
import { EnemyForm } from '../pages/enemy/enemy-form/enemy-form';

export const routes: Routes = [
    {
        path: '',
        component: RootComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                component: HomeComponent,
                canActivate: [authGuard],
            },
            {
                path: 'home',
                component: HomeComponent,
                canActivate: [authGuard],
            },
            // ROTAS DE STORY
            {
                path: 'stories',
                component: ListStoriesPage,
                canActivate: [authGuard],
            },
            {
                path: 'stories/form',
                component: StoryFormComponent,
                canActivate: [authGuard],
            },
            {
                path: 'stories/form/:storyId',
                component: StoryFormComponent,
                canActivate: [authGuard],
            },
            {
                path: 'stories/:storyId',
                component: StoryDetailsPage,
                canActivate: [authGuard],
                canActivateChild: [authGuard],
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
                    {
                        path: 'attributes',
                        component: ListAttributes,
                    },
                    {
                        path: 'enemies',
                        component: ListEnemies,
                    },
                ],
            },
            // ROTAS DE PARAGRAPH
            {
                path: 'paragraph/form',
                component: ParagraphForm,
                canActivate: [authGuard],
            },
            {
                path: 'paragraph/form/:paragraphId',
                component: ParagraphForm,
                canActivate: [authGuard],
            },
            {
                path: 'paragraph/details/:paragraphId',
                component: ParagraphDetails,
                canActivate: [authGuard],
            },
            // ROTAS DE ITEM
            {
                path: 'item/details/:itemId',
                component: ItemDetails,
                canActivate: [authGuard],
            },
            {
                path: 'item/form',
                component: ItemForm,
                canActivate: [authGuard],
            },
            {
                path: 'item/form/:itemId',
                component: ItemForm,
                canActivate: [authGuard],
            },
            // ROTAS DE ATTRIBUTE
            {
                path: 'attribute/details/:attributeId',
                component: AttributeDetails,
                canActivate: [authGuard],
            },
            {
                path: 'attribute/form',
                component: AttributeForm,
                canActivate: [authGuard],
            },
            {
                path: 'attribute/form/:attributeId',
                component: AttributeForm,
                canActivate: [authGuard],
            },
            // ROTAS DE Enemy
            {
                path: 'enemy/details/:enemyId',
                component: EnemyDetails,
                canActivate: [authGuard],
            },
            {
                path: 'enemy/form',
                component: EnemyForm,
                canActivate: [authGuard],
            },
            {
                path: 'enemy/form/:enemyId',
                component: EnemyForm,
                canActivate: [authGuard],
            },
        ],
    },
    {
        path: 'login',
        component: LoginComponent,
    },
];
