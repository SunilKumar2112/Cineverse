/**
 * Enterprise Logging Utility
 * Provides structured logging with log levels and standardized formatting.
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class Logger {
    private level: LogLevel = 'info';

    constructor(level: LogLevel = 'info') {
        this.level = level;
    }

    private getTimeStamp(): string {
        return new Date().toISOString();
    }

    private formatMessage(level: LogLevel, message: string, context?: Record<string, unknown>): string {
        const contextString = context ? ` | Context: ${JSON.stringify(context)}` : '';
        return `[${this.getTimeStamp()}] [${level.toUpperCase()}] ${message}${contextString}`;
    }

    info(message: string, context?: Record<string, unknown>): void {
        console.info(this.formatMessage('info', message, context));
    }

    warn(message: string, context?: Record<string, unknown>): void {
        console.warn(this.formatMessage('warn', message, context));
    }

    error(message: string, context?: Record<string, unknown>): void {
        console.error(this.formatMessage('error', message, context));
    }

    debug(message: string, context?: Record<string, unknown>): void {
        if (this.level === 'debug') {
            console.debug(this.formatMessage('debug', message, context));
        }
    }
}

export const logger = new Logger(import.meta.env.DEV ? 'debug' : 'info');
