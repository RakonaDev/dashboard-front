import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { NbSidebarModule, NbThemeModule } from '@nebular/theme';
import { routes } from './app.routes';
import { provideApiBaseUrl } from './core/config/api.config';
import { cacheInterceptor } from './core/http/cache.interceptor';
import { authInterceptor } from './features/auth/data-access/auth.interceptor';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor, cacheInterceptor])),
    importProvidersFrom(NbThemeModule.forRoot({ name: 'default' }), NbSidebarModule.forRoot()),
    provideApiBaseUrl('http://localhost:8083/api'),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura
      }
    })
  ],
};
