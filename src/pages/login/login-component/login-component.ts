import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../service/authentication.service';
import { FeedbackMessageService } from '../../../service/feedback-message.service';
import { LoginRequest } from '../../../dto/login-request';
import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';
import { ActivatedRoute, Router } from '@angular/router';
import { Fluid } from 'primeng/fluid';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';

@Component({
    selector: 'app-login-component',
    standalone: true,
    templateUrl: 'login-component.html',
    providers: [RxFormBuilder],
    imports: [Fluid, ReactiveFormsModule, ButtonDirective, InputText],
})
export class LoginComponent implements OnInit {
    loginForm: RxFormGroup;

    constructor(
        private authService: AuthService,
        private feedbackService: FeedbackMessageService,
        private formBuilder: RxFormBuilder,
        private route: ActivatedRoute,
        private router: Router,
    ) {}

    ngOnInit() {
        this.loginForm = this.formBuilder.formGroup(new LoginRequest()) as RxFormGroup;
    }

    onSubmit() {
        if (this.loginForm.valid) {
            const loginRequest: LoginRequest = this.loginForm.getRawValue() as LoginRequest;
            this.authService.login(loginRequest).subscribe({
                next: (response) => {
                    this.feedbackService.showSuccessResponse('Success', 'Login successful');
                    this.router.navigate(['/stories']);
                },
                error: (error) => {
                    this.feedbackService.showErrorsResponse(
                        'Error',
                        'Login failed: ' + error.error.message,
                    );
                },
            });
        }
    }
}
