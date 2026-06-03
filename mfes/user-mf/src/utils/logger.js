import log from 'loglevel';

log.setLevel(process.env.NODE_ENV === 'production' ? 'warn' : 'info');

const logger = {
  debug: (message, ...args) => log.debug(`[user-mfe] ${message}`, ...args),
  info: (message, ...args) => log.info(`[user-mfe] ${message}`, ...args),
  warn: (message, ...args) => log.warn(`[user-mfe] ${message}`, ...args),
  error: (message, ...args) => log.error(`[user-mfe] ${message}`, ...args),
};

export default logger;