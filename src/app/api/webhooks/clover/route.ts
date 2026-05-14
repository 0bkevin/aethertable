export async function POST(request: Request) {
  const payloadText = await request.text()

  let parsedPayload: unknown
  try {
    parsedPayload = payloadText ? JSON.parse(payloadText) : {}
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 })
  }

  return Response.json(
    {
      accepted: true,
      received: typeof parsedPayload === "object" && parsedPayload !== null,
      eventCount:
        typeof parsedPayload === "object" &&
        parsedPayload !== null &&
        "events" in parsedPayload &&
        Array.isArray((parsedPayload as { events?: unknown[] }).events)
          ? (parsedPayload as { events?: unknown[] }).events?.length ?? 0
          : 1,
    },
    { status: 200 },
  )
}
