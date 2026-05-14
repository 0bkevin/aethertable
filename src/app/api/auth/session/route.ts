import { cookies } from "next/headers"

const SESSION_COOKIE = "aethertable_session"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const label = typeof body?.label === "string" && body.label.trim() ? body.label.trim() : "demo-merchant"
    const cookieStore = await cookies()

    cookieStore.set(SESSION_COOKIE, label, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })

    return Response.json({ success: true, label })
  } catch {
    return Response.json({ error: "Internal error" }, { status: 500 })
  }
}

export async function GET() {
  const cookieStore = await cookies()
  const label = cookieStore.get(SESSION_COOKIE)?.value ?? null
  return Response.json({ label })
}

export async function DELETE() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  return Response.json({ success: true })
}
