export async function POST() {
  return Response.json({
    status: "queued",
    detail: "Demo worker does not perform background processing in the MVP.",
  })
}
