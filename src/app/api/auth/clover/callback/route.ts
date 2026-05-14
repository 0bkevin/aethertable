import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const merchantId = url.searchParams.get("merchant_id") ?? "demo"

  const response = NextResponse.redirect(new URL("/dashboard", url))
  response.cookies.set("aethertable_session", `clover:${merchantId}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return response
}
