import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { ConfigService } from '../config/config.service';

/**
 * Pings the backend's `/health/` endpoint. Called once at app start so a
 * sleeping host (e.g. Render's free tier) begins waking up while the user is
 * still looking at the landing page, instead of on their first real request.
 */
@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  /** Fire-and-forget: never throws and never blocks the caller. */
  ping(): void {
    // `/health/` is mounted at the server root, not under `/api`, so use the
    // origin of apiBaseUrl. It also means the auth interceptor (which only
    // touches URLs under apiBaseUrl) leaves this request alone.
    const url = `${new URL(this.config.apiBaseUrl).origin}/health/`;
    this.http.get(url, { responseType: 'text' }).subscribe({ error: () => {} });
  }
}
