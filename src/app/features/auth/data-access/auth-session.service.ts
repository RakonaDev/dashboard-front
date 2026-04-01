import { computed, Injectable, signal } from '@angular/core';
import { CacheService } from '../../../core/cache/cache.service';
import { AuthSession, AuthUser } from './auth.models';

const AUTH_SESSION_CACHE_KEY = 'auth:session';
const AUTH_SESSION_TTL_MS = 24 * 60 * 60 * 1000;

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly sessionState;

  readonly session = computed(() => this.sessionState());
  readonly user = computed(() => this.sessionState()?.user ?? null);
  readonly isAuthenticated = computed(() => !!this.sessionState()?.accessToken);

  constructor(private readonly cacheService: CacheService) {
    this.sessionState = signal<AuthSession | null>(this.cacheService.get<AuthSession>(AUTH_SESSION_CACHE_KEY));
  }

  getAccessToken(): string | null {
    return this.sessionState()?.accessToken ?? null;
  }

  setSession(session: AuthSession): void {
    this.sessionState.set(session);
    this.cacheService.set(AUTH_SESSION_CACHE_KEY, session, {
      ttlMs: AUTH_SESSION_TTL_MS,
      persist: true,
    });
  }

  updateUser(user: AuthUser): void {
    const currentSession = this.sessionState();

    if (!currentSession) {
      return;
    }

    this.setSession({
      ...currentSession,
      user,
    });
  }

  clearSession(): void {
    this.sessionState.set(null);
    this.cacheService.remove(AUTH_SESSION_CACHE_KEY);
    this.cacheService.clearByPrefix('http:');
  }
}