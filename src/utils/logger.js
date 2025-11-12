// frontend/src/utils/logger.js
const isDev = import.meta.env.MODE === 'development';

export const logger = {
  log: (...args) => {
    if (isDev) console.log(...args);
  },
  
  info: (...args) => {
    if (isDev) console.info(...args);
  },
  
  warn: (...args) => {
    if (isDev) console.warn(...args);
  },
  
  error: (...args) => {
    // Always log errors
    console.error(...args);
  },
  
  debug: (...args) => {
    if (isDev) console.debug(...args);
  },
  
  // For production, you might want to send to error tracking service
  reportError: (error, context = {}) => {
    console.error('Error:', error, 'Context:', context);
    
    // TODO: Integrate with Sentry or similar service
    // if (window.Sentry) {
    //   window.Sentry.captureException(error, { extra: context });
    // }
  }
};

export default logger;
