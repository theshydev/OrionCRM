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

export const config = {
  // Server
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  PORT: parseInt(getEnvVar('PORT', '3001'), 10),
  HOST: getEnvVar('HOST', '0.0.0.0'),

  // Database
  DATABASE_URL: getEnvVar('DATABASE_URL'),

  // CORS
  CORS_ORIGIN: getEnvVar('CORS_ORIGIN', 'http://localhost:3000'),

  // Logging
  LOG_LEVEL: getEnvVar('LOG_LEVEL', 'info'),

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
