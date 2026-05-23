/**
 * Wait + retry helpers built on top of Playwright primitives.
 * Prefer Playwright's auto-waiting; reach for these only when needed.
 */
import { Page, Locator, expect } from '@playwright/test';
import { Logger } from './Logger';

export class WaitHelper {
  /** Wait until network is idle (no in-flight requests for 500ms). */
  static async forNetworkIdle(page: Page, timeoutMs = 15_000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout: timeoutMs });
  }

  /** Wait until a locator is both visible AND enabled. */
  static async forInteractive(locator: Locator, timeoutMs = 10_000): Promise<void> {
    await expect(locator).toBeVisible({ timeout: timeoutMs });
    await expect(locator).toBeEnabled({ timeout: timeoutMs });
  }

  /** Wait until URL matches a pattern. */
  static async forUrl(page: Page, pattern: string | RegExp, timeoutMs = 15_000): Promise<void> {
    await page.waitForURL(pattern, { timeout: timeoutMs });
  }

  /**
   * Retry an async operation. Useful for flaky third-party calls;
   * NOT for waiting on UI — let Playwright auto-wait instead.
   */
  static async retry<T>(
    fn: () => Promise<T>,
    options: { attempts?: number; delayMs?: number; label?: string } = {},
  ): Promise<T> {
    const attempts = options.attempts ?? 3;
    const delay = options.delayMs ?? 500;
    let lastError: unknown;
    for (let i = 1; i <= attempts; i++) {
      try {
        return await fn();
      } catch (err) {
        lastError = err;
        Logger.warn(`retry ${i}/${attempts}${options.label ? ` (${options.label})` : ''}: ${err}`);
        if (i < attempts) await new Promise((r) => setTimeout(r, delay * i));
      }
    }
    throw lastError;
  }
}
