import { Component } from '@angular/core';
import {
    Router,
    RouterLink,
    RouterLinkActive,
    RouterModule,
    RouterOutlet,
} from '@angular/router';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { AuthService } from '../../service/authentication.service';
import { ButtonDirective } from 'primeng/button';
import { SignOut } from '@primeicons/angular/sign-out';

@Component({
    selector: 'app-page-root',
    templateUrl: './root.component.html',
    standalone: true,
    imports: [
        RouterModule,
        RouterLink,
        RouterLinkActive,
        RouterOutlet,
        Toast,
        ConfirmDialog,
        ButtonDirective,
        SignOut,
    ],
})
export class RootComponent {
    constructor(
        private authService: AuthService,
        private router: Router,
    ) {}

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
