/**
 * Environment configuration with validation
 * Ensures all required environment variables are set at startup
 */

function getEnvVar(name: string, defaultValue?: string): string {
  const value = process.env[name];

  if (!value) {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Required environment variable not set: ${name}`);
  }

  return value;
}

function parsePort(value: string): number {
  const port = Number.parseInt(value, 10);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid PORT value: ${value}`);
  }
  return port;
}

function parseCorsOrigins(value: string): string | string[] {
  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (origins.length <= 1) {
    return origins[0] ?? 'http://localhost:3000';
  }

  return origins;
}

function getOptionalEnvVar(name: string): string | undefined {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    return undefined;
  }
  return value;
}

export const config = {
  // Server
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  PORT: parsePort(getEnvVar('PORT', '3001')),
  HOST: getEnvVar('HOST', '0.0.0.0'),

  // Database
  DATABASE_URL: getEnvVar('DATABASE_URL'),

  // CORS
  CORS_ORIGIN: parseCorsOrigins(getEnvVar('CORS_ORIGIN', 'http://localhost:3000')),

  // Logging
  LOG_LEVEL: getEnvVar('LOG_LEVEL', 'info'),

  // AI
  GEMINI_API_KEY: getOptionalEnvVar('GEMINI_API_KEY'),
  GEMINI_MODEL: getEnvVar('GEMINI_MODEL', 'gemini-2.0-flash'),

  isProduction: () => config.NODE_ENV === 'production',
  isDevelopment: () => config.NODE_ENV === 'development',
};

/**
 * Validate configuration at startup
 */
export function validateConfig(): void {
  const requiredVars = ['DATABASE_URL'];

  for (const varName of requiredVars) {
    try {
      getEnvVar(varName);
    } catch {
      throw new Error(
        `Configuration error: ${varName} is required. Please set it in your .env file.`
      );
    }
  }
}
