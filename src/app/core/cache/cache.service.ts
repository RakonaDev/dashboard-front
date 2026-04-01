import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

interface CacheEntry<T> {
  expiresAt: number;
  value: T;
}

interface CacheOptions {
  ttlMs?: number;
  persist?: boolean;
}

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly memoryCache = new Map<string, CacheEntry<unknown>>();
  private readonly storagePrefix = 'dashboard-temp-1:cache:';

  get<T>(key: string): T | null {
    const memoryEntry = this.memoryCache.get(key) as CacheEntry<T> | undefined;
    const memoryValue = this.readEntry<T>(memoryEntry, () => this.memoryCache.delete(key));

    if (memoryValue !== undefined) {
      return memoryValue;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const storedEntry = sessionStorage.getItem(this.storageKey(key));

    if (!storedEntry) {
      return null;
    }

    try {
      const parsedEntry = JSON.parse(storedEntry) as CacheEntry<T>;
      const storedValue = this.readEntry(parsedEntry, () => sessionStorage.removeItem(this.storageKey(key)));

      if (storedValue === undefined) {
        return null;
      }

      this.memoryCache.set(key, parsedEntry);
      return storedValue;
    } catch {
      sessionStorage.removeItem(this.storageKey(key));
      return null;
    }
  }

  set<T>(key: string, value: T, options: CacheOptions = {}): void {
    const ttlMs = options.ttlMs ?? 5 * 60 * 1000;
    const entry: CacheEntry<T> = {
      value,
      expiresAt: Date.now() + ttlMs,
    };

    this.memoryCache.set(key, entry);

    if (!options.persist || !isPlatformBrowser(this.platformId)) {
      return;
    }

    sessionStorage.setItem(this.storageKey(key), JSON.stringify(entry));
  }

  remove(key: string): void {
    this.memoryCache.delete(key);

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    sessionStorage.removeItem(this.storageKey(key));
  }

  clearByPrefix(prefix: string): void {
    Array.from(this.memoryCache.keys())
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => this.memoryCache.delete(key));

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    Array.from({ length: sessionStorage.length }, (_, index) => sessionStorage.key(index))
      .filter((key): key is string => !!key)
      .filter((key) => key.startsWith(this.storageKey(prefix)))
      .forEach((key) => sessionStorage.removeItem(key));
  }

  private readEntry<T>(entry: CacheEntry<T> | undefined, onExpired: () => void): T | undefined {
    if (!entry) {
      return undefined;
    }

    if (entry.expiresAt <= Date.now()) {
      onExpired();
      return undefined;
    }

    return entry.value;
  }

  private storageKey(key: string): string {
    return `${this.storagePrefix}${key}`;
  }
}