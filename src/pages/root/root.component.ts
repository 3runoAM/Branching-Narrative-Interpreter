import { Component } from '@angular/core';
import {
  isActive,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
} from '@angular/router';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';

@Component({
    selector: 'app-page-root',
    templateUrl: './root.component.html',
    standalone: true,
    imports: [RouterModule, RouterLink, RouterLinkActive, RouterOutlet, Toast, ConfirmDialog],
})
export class RootComponent {
    protected readonly isActive = isActive;
}
