import pino from "pino"

import { env, featureFlags } from "@/lib/env"

declare global {
  var __aethertableLogger: pino.Logger | undefined
}

const transport =
  !featureFlags.isProduction && process.env.CI !== "true"
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      }
    : undefined

export const logger =
  globalThis.__aethertableLogger ??
  pino({
    name: "aethertable",
    level: env.logLevel,
    base: {
      service: "aethertable",
      environment: env.nodeEnv,
    },
    redact: {
      paths: [
        "req.headers.authorization",
        "req.headers.cookie",
        "accessToken",
        "refreshToken",
        "authToken",
      ],
      censor: "[REDACTED]",
    },
    transport,
  })

if (!featureFlags.isProduction) {
  globalThis.__aethertableLogger = logger
}
