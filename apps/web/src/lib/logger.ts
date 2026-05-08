/* ═══════════════════════════════════════════════════════
   Structured Logger — CUET Prep (Next.js server-side)
   
   JSON output in production (for log aggregation),
   colored human-readable output in development.
   ═══════════════════════════════════════════════════════ */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogContext {
  requestId?: string;
  userId?: string;
  path?: string;
  method?: string;
  statusCode?: number;
  durationMs?: number;
  error?: string;
  [key: string]: unknown;
}

class Logger {
  private service: string;

  constructor(service: string) {
    this.service = service;
  }

  private log(level: LogLevel, message: string, context?: LogContext) {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      service: this.service,
      message,
      ...(context || {}),
    };

    const fn =
      level === 'error'
        ? console.error
        : level === 'warn'
          ? console.warn
          : level === 'debug'
            ? console.debug
            : console.log;

    if (process.env.NODE_ENV === 'production') {
      // JSON lines for log aggregation (Loki, ELK, etc.)
      fn(JSON.stringify(entry));
    } else {
      // Dev: colored output
      const colors: Record<LogLevel, string> = {
        debug: '\x1b[36m',
        info: '\x1b[32m',
        warn: '\x1b[33m',
        error: '\x1b[31m',
      };
      const reset = '\x1b[0m';
      const dim = '\x1b[90m';
      fn(
        `${colors[level]}[${level.toUpperCase()}]${reset} ${dim}[${this.service}]${reset} ${message}`,
        context && Object.keys(context).length > 0 ? context : '',
      );
    }
  }

  debug(msg: string, ctx?: LogContext) {
    this.log('debug', msg, ctx);
  }
  info(msg: string, ctx?: LogContext) {
    this.log('info', msg, ctx);
  }
  warn(msg: string, ctx?: LogContext) {
    this.log('warn', msg, ctx);
  }
  error(msg: string, ctx?: LogContext) {
    this.log('error', msg, ctx);
  }
}

/** Pre-configured loggers for different concerns */
export const logger = {
  auth: new Logger('auth'),
  api: new Logger('api'),
  rag: new Logger('rag'),
  app: new Logger('app'),
  middleware: new Logger('middleware'),
};

/** Create a custom named logger */
export function createLogger(name: string) {
  return new Logger(name);
}
