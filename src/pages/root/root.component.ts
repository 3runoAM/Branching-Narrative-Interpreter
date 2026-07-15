import { Component } from '@angular/core';
import {
  isActive,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
} from '@angular/router';

@Component({
  selector: 'app-page-root',
  templateUrl: './root.component.html',
  standalone: true,
  imports: [RouterModule, RouterLink, RouterLinkActive, RouterOutlet],
})
export class RootComponent {
  protected readonly isActive = isActive;
}
