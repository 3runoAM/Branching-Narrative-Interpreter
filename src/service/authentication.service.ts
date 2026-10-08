import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { TokenResponse } from '../dto/token-response';
import { LoginRequest } from '../dto/login-request';

@Injectable({ providedIn: 'root' })
export class AuthService {
    constructor(private http: HttpClient) {}

    private readonly baseUrl = 'http://localhost:8081/auth';
    private readonly TOKEN_KEY = 'token';

    login(loginRequest: LoginRequest) {
        return this.http.post<TokenResponse>(`${this.baseUrl}/login`, loginRequest)
            .pipe(tap((res) => localStorage.setItem(this.TOKEN_KEY, res.token)));
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
    }

    isLoggedIn(): boolean {
        return this.getToken() !== null;
    }
}
