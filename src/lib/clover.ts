import { env, featureFlags } from "@/lib/env"

export const cloverEventTopics = ["payment.created", "order.updated"] as const

export function getCloverConfig() {
  return {
    environment: env.cloverEnvironment,
    oauthBaseUrl:
      env.cloverEnvironment === "production"
        ? "https://www.clover.com"
        : "https://sandbox.dev.clover.com",
    apiBaseUrl:
      env.cloverEnvironment === "production"
        ? "https://api.clover.com"
        : "https://apisandbox.dev.clover.com",
    isConfigured: featureFlags.isCloverConfigured,
  }
}
