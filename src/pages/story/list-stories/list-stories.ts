import { Component } from '@angular/core';
import { Fluid } from 'primeng/fluid';

@Component({
    selector: 'app-list-stories',
    templateUrl: './list-stories-page.html',
    standalone: true,
    imports: [Fluid],
})
export class ListStoriesPage {}
