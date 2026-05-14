import { createClient } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"

import { env, featureFlags } from "@/lib/env"
import * as schema from "@/server/db/schema"

let db: ReturnType<typeof drizzle<typeof schema>> | null = null

export function getDb() {
  if (!featureFlags.isTursoConfigured) {
    throw new Error(
      "Turso is not configured. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.",
    )
  }

  if (!db) {
    const client = createClient({
      url: env.tursoDatabaseUrl!,
      authToken: env.tursoAuthToken,
    })

    db = drizzle({ client, schema })
  }

  return db
}
