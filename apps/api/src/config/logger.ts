/**
 * Logger configuration for Fastify
 * Provides structured logging with appropriate levels
 */

import { config } from './index.js';

export const loggerConfig = {
  level: config.LOG_LEVEL,
  serializers: {
    req: (request: { method?: string; url?: string }) => ({
      method: request.method,
      url: request.url,
    }),
  },
  timestamp: () => `,"timestamp":"${new Date(Date.now()).toISOString()}"`,
};
