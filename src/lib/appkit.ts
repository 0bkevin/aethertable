import { env } from "@/lib/env"

export const projectId = env.reownProjectId

export const appKitMetadata = {
  name: "AetherTable",
  description: "Demo treasury operations for Clover merchants.",
  url: env.appUrl,
  icons: [`${env.appUrl}/favicon.ico`],
}
