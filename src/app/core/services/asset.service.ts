import { Injectable } from '@angular/core';
import { SupabaseClient, createClient } from '@supabase/supabase-js';
import { Observable, of, shareReplay } from 'rxjs';
import { environment, supabaseConfigured } from '../../../environments/environment';

/**
 * Resolves public Supabase Storage URLs and caches them for the lifetime of the
 * app. Every lookup has a local fallback so the site still looks complete before
 * Supabase is configured or when an asset is missing.
 */
@Injectable({ providedIn: 'root' })
export class AssetService {
  private readonly client: SupabaseClient | null = supabaseConfigured
    ? createClient(environment.supabase.url, environment.supabase.anonKey)
    : null;
  private readonly cache = new Map<string, Observable<string>>();
  private readonly bucket = environment.storage.bucket;
  private readonly root = environment.storage.root.replace(/^\/+|\/+$/g, '');

  url(storagePath: string, fallback: string): Observable<string> {
    if (!this.client || !storagePath) {
      return of(fallback);
    }

    const normalized = storagePath.replace(/^\/+/, '');
    const fullPath =
      this.root && !normalized.startsWith(`${this.root}/`)
        ? `${this.root}/${normalized}`
        : normalized;

    const cached = this.cache.get(fullPath);
    if (cached) {
      return cached;
    }

    let publicUrl = fallback;
    try {
      const { data } = this.client.storage.from(this.bucket).getPublicUrl(fullPath);
      publicUrl = data?.publicUrl || fallback;
    } catch (error: unknown) {
      console.warn(
        `[AssetService] Could not resolve "${fullPath}". Using the local fallback.`,
        error,
      );
    }

    const request$ = of(publicUrl).pipe(
      shareReplay({ bufferSize: 1, refCount: false }),
    );

    this.cache.set(fullPath, request$);
    return request$;
  }
}
