import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../service/authentication.service'
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
    constructor(
        private router: Router,
        private authService: AuthService,
    ) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const tokenString = this.authService.getToken();
        const isLogin = request.url.endsWith("auth/login");

        if (tokenString && !isLogin) {
            request = request.clone({
                setHeaders: { Authorization: `Bearer ${tokenString}` },
            });
        }

        return next.handle(request).pipe(
            catchError((err) => {
                if (err.status === 401 && !isLogin) {
                    this.authService.logout();
                    this.router.navigate(["/login"]);
                }
                return throwError(() => err);
            }),
        );
    }
}
