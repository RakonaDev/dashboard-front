import { HttpContext, HttpContextToken } from '@angular/common/http';

export interface HttpCacheOptions {
  key?: string;
  ttlMs?: number;
  persist?: boolean;
}

export const HTTP_CACHE_ENABLED = new HttpContextToken<boolean>(() => false);
export const HTTP_CACHE_KEY = new HttpContextToken<string>(() => '');
export const HTTP_CACHE_PERSIST = new HttpContextToken<boolean>(() => false);
export const HTTP_CACHE_TTL_MS = new HttpContextToken<number>(() => 5 * 60 * 1000);

export function withHttpCache(options: HttpCacheOptions = {}): HttpContext {
  return new HttpContext()
    .set(HTTP_CACHE_ENABLED, true)
    .set(HTTP_CACHE_KEY, options.key ?? '')
    .set(HTTP_CACHE_PERSIST, options.persist ?? false)
    .set(HTTP_CACHE_TTL_MS, options.ttlMs ?? 5 * 60 * 1000);
}