const LOCALHOST_REOWN_PROJECT_ID = "b56e18d47c72ab683b10814fe9495694"

export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  nodeEnv: process.env.NODE_ENV ?? "development",
  logLevel: process.env.LOG_LEVEL ?? "info",
  reownProjectId:
    process.env.NEXT_PUBLIC_REOWN_PROJECT_ID ?? LOCALHOST_REOWN_PROJECT_ID,
  tursoDatabaseUrl: process.env.TURSO_DATABASE_URL,
  tursoAuthToken: process.env.TURSO_AUTH_TOKEN,
  cloverEnvironment: process.env.CLOVER_ENVIRONMENT ?? "sandbox",
  cloverClientId: process.env.CLOVER_CLIENT_ID,
  cloverClientSecret: process.env.CLOVER_CLIENT_SECRET,
  cloverWebhookSecret: process.env.CLOVER_WEBHOOK_SECRET,
} as const

export const featureFlags = {
  usingLocalhostReownProjectId: !process.env.NEXT_PUBLIC_REOWN_PROJECT_ID,
  isTursoConfigured: Boolean(
    env.tursoDatabaseUrl && env.tursoAuthToken,
  ),
  isCloverConfigured: Boolean(
    env.cloverClientId &&
      env.cloverClientSecret &&
      env.cloverWebhookSecret,
  ),
  isProduction: env.nodeEnv === "production",
} as const
