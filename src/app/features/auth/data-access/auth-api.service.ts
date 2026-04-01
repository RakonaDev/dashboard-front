import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api.config';
import { withHttpCache } from '../../../core/http/cache.context';
import { AuthSession, AuthUser, LoginCredentials } from './auth.models';
import { AuthSessionService } from './auth-session.service';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);
  private readonly authSessionService = inject(AuthSessionService);

  login(credentials: LoginCredentials): Observable<AuthSession> {
    return this.httpClient
      .post<AuthSession>(this.buildUrl('/v1/auth/login'), credentials)
      .pipe(tap((session) => this.authSessionService.setSession(session)));
  }

  getProfile(): Observable<AuthUser> {
    return this.httpClient
      .get<AuthUser>(this.buildUrl('auth/me'), {
        context: withHttpCache({
          key: 'auth:profile',
          ttlMs: 5 * 60 * 1000,
          persist: true,
        }),
      })
      .pipe(tap((user) => this.authSessionService.updateUser(user)));
  }

  logout(): void {
    this.authSessionService.clearSession();
  }

  private buildUrl(path: string): string {
    const normalizedBaseUrl = this.apiBaseUrl.replace(/\/$/, '');
    const normalizedPath = path.replace(/^\//, '');

    return `${normalizedBaseUrl}/${normalizedPath}`;
  }
}