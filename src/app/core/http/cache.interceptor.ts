import {
  HttpEvent,
  HttpHeaders,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { CacheService } from '../cache/cache.service';
import { HTTP_CACHE_ENABLED, HTTP_CACHE_KEY, HTTP_CACHE_PERSIST, HTTP_CACHE_TTL_MS } from './cache.context';

interface CachedHttpResponse<T> {
  body: T;
  headers: Record<string, string[]>;
  status: number;
  statusText: string;
  url: string | null;
}

export const cacheInterceptor: HttpInterceptorFn = (request, next): Observable<HttpEvent<unknown>> => {
  if (request.method !== 'GET' || !request.context.get(HTTP_CACHE_ENABLED)) {
    return next(request);
  }

  const cacheService = inject(CacheService);
  const cacheKey = request.context.get(HTTP_CACHE_KEY) || `http:${request.urlWithParams}`;
  const cachedResponse = cacheService.get<CachedHttpResponse<unknown>>(cacheKey);

  if (cachedResponse) {
    return of(
      new HttpResponse({
        body: cachedResponse.body,
        headers: new HttpHeaders(cachedResponse.headers),
        status: cachedResponse.status,
        statusText: cachedResponse.statusText,
        url: cachedResponse.url ?? request.urlWithParams,
      }),
    );
  }

  return next(request).pipe(
    tap((event) => {
      if (!(event instanceof HttpResponse)) {
        return;
      }

      cacheService.set(cacheKey, serializeResponse(event), {
        ttlMs: request.context.get(HTTP_CACHE_TTL_MS),
        persist: request.context.get(HTTP_CACHE_PERSIST),
      });
    }),
  );
};

function serializeResponse(response: HttpResponse<unknown>): CachedHttpResponse<unknown> {
  const headers: Record<string, string[]> = {};

  response.headers.keys().forEach((headerName) => {
    headers[headerName] = response.headers.getAll(headerName) ?? [];
  });

  return {
    body: response.body,
    headers,
    status: response.status,
    statusText: response.statusText,
    url: response.url,
  };
}