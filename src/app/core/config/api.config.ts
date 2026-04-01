import { InjectionToken, Provider } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('http://localhost:8083/', {
  factory: () => '/api',
});

export function provideApiBaseUrl(baseUrl: string): Provider {
  return {
    provide: API_BASE_URL,
    useValue: baseUrl,
  };
}