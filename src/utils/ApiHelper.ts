/**
 * Lightweight HTTP client wrapper around Playwright's APIRequestContext.
 * Adds default headers, logging, and JSON convenience methods.
 */
import { APIRequestContext, request as pwRequest } from '@playwright/test';
import { Logger } from './Logger';

export interface ApiClientOptions {
  baseURL: string;
  extraHeaders?: Record<string, string>;
}

export class ApiHelper {
  private ctx!: APIRequestContext;
  readonly baseURL: string;
  private extraHeaders: Record<string, string>;

  constructor(options: ApiClientOptions) {
    this.baseURL = options.baseURL.replace(/\/$/, '');
    this.extraHeaders = options.extraHeaders ?? {};
  }

  /** Create the underlying request context. Call once per test. */
  async init(): Promise<void> {
    this.ctx = await pwRequest.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: { Accept: 'application/json', ...this.extraHeaders },
    });
  }

  /** Release sockets when the test is done. */
  async dispose(): Promise<void> {
    if (this.ctx) await this.ctx.dispose();
  }

  /** Attach an auth header for all subsequent calls. */
  setBearer(token: string): void {
    this.extraHeaders = { ...this.extraHeaders, Authorization: `Bearer ${token}` };
  }

  async get<T = unknown>(path: string, params?: Record<string, string | number>): Promise<T> {
    const url = this.buildUrl(path, params);
    Logger.debug('GET', url);
    const r = await this.ctx.get(path, {
      params: params as Record<string, string | number> | undefined,
      headers: this.extraHeaders,
    });
    return this.parse<T>(r, 'GET ' + path);
  }

  async post<T = unknown>(path: string, body?: unknown): Promise<T> {
    Logger.debug('POST', this.baseURL + path);
    const r = await this.ctx.post(path, { data: body, headers: this.extraHeaders });
    return this.parse<T>(r, 'POST ' + path);
  }

  async put<T = unknown>(path: string, body?: unknown): Promise<T> {
    const r = await this.ctx.put(path, { data: body, headers: this.extraHeaders });
    return this.parse<T>(r, 'PUT ' + path);
  }

  async delete<T = unknown>(path: string): Promise<T> {
    const r = await this.ctx.delete(path, { headers: this.extraHeaders });
    return this.parse<T>(r, 'DELETE ' + path);
  }

  private buildUrl(path: string, params?: Record<string, string | number>): string {
    const u = new URL(path.startsWith('http') ? path : this.baseURL + path);
    if (params) {
      for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
    }
    return u.toString();
  }

  private async parse<T>(
    response: Awaited<ReturnType<APIRequestContext['get']>>,
    label: string,
  ): Promise<T> {
    if (!response.ok()) {
      const text = await response.text().catch(() => '');
      throw new Error(`${label} → HTTP ${response.status()} ${response.statusText()}\n${text}`);
    }
    const ct = response.headers()['content-type'] ?? '';
    if (ct.includes('application/json')) return (await response.json()) as T;
    return (await response.text()) as unknown as T;
  }
}
