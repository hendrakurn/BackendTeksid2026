interface Env {
  DATABASE_URL: string;
  REDIS_URL: string;
  JWT_SECRET: string;
  PORT: number;
  NODE_ENV: "development" | "production" | "test";
}

function validateEnv(): Env {
  const required = ["DATABASE_URL", "REDIS_URL", "JWT_SECRET"];

  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  if (isNaN(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid PORT: ${process.env.PORT}`);
  }

  return {
    DATABASE_URL: process.env.DATABASE_URL,
    REDIS_URL: process.env.REDIS_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    PORT: port,
    NODE_ENV: (process.env.NODE_ENV || "development") as any,
  };
}

export const env = validateEnv();
