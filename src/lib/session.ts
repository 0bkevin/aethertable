import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"

import { env } from "./env"

const SESSION_COOKIE = "aethertable_session"

// Uses a 32-byte secret derived from webhook secret if a dedicated JWT secret is missing
const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET ?? env.cloverWebhookSecret ?? "development_secret_only_for_local_testing_do_not_use_in_prod",
)

export type SessionPayload = {
  address: string
  chainId: string
}

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET)
}

export async function decrypt(input: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(input, SECRET, {
      algorithms: ["HS256"],
    })
    return payload as SessionPayload
  } catch {
    return null
  }
}

export async function createSession(address: string, chainId: string) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const session = await encrypt({ address, chainId })

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, session, {
    expires,
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    path: "/",
  })
}

export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function getSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE)?.value
  if (!session) return null
  return await decrypt(session)
}
