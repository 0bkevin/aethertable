export async function GET() {
  return Response.json({
    name: "AetherTable",
    status: "ok",
    mode: "mvp-demo",
    routes: ["/", "/dashboard", "/tab/[orderId]", "/api/webhooks/clover"],
  })
}
