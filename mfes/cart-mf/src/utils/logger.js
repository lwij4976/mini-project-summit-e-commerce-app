import log from 'loglevel';

log.setLevel(process.env.NODE_ENV === 'production' ? 'warn' : 'info');

const logger = {
  debug: (message, ...args) => log.debug(`[cart-mfe] ${message}`, ...args),
  info: (message, ...args) => log.info(`[cart-mfe] ${message}`, ...args),
  warn: (message, ...args) => log.warn(`[cart-mfe] ${message}`, ...args),
  error: (message, ...args) => log.error(`[cart-mfe] ${message}`, ...args),
};

export default logger;