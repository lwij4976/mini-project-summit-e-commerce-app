const logger = {
  info: (message) => {
    console.log(`[HOME-INFO] ${message}`);
  },

  error: (message, error) => {
    console.error(`[HOME-ERROR] ${message}`, error);
  },

  warn: (message) => {
    console.warn(`[HOME-WARN] ${message}`);
  },
};

export default logger;