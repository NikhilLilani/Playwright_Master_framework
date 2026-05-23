/**
 * Tiny logger with levels and timestamps. No external deps.
 */
import { config } from '../config';

type Level = 'debug' | 'info' | 'warn' | 'error';
const ORDER: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const ACTIVE: Level = (config.logLevel as Level) ?? 'info';

function should(level: Level): boolean {
  return ORDER[level] >= ORDER[ACTIVE];
}

function stamp(): string {
  return new Date().toISOString();
}

export const Logger = {
  debug(...args: unknown[]): void {
    if (should('debug')) console.debug(`[${stamp()}] [DEBUG]`, ...args);
  },
  info(...args: unknown[]): void {
    if (should('info')) console.info(`[${stamp()}] [INFO ]`, ...args);
  },
  warn(...args: unknown[]): void {
    if (should('warn')) console.warn(`[${stamp()}] [WARN ]`, ...args);
  },
  error(...args: unknown[]): void {
    if (should('error')) console.error(`[${stamp()}] [ERROR]`, ...args);
  },
  step(label: string): void {
    if (should('info')) console.info(`[${stamp()}] [STEP ] ─ ${label}`);
  },
};
