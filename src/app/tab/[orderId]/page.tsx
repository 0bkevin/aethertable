import Link from "next/link"
import { CheckCircle2, CreditCard, QrCode, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const orderItems = [
  { name: "Charred salmon", price: "$26.00", owner: "Maya" },
  { name: "House salad", price: "$12.00", owner: "Leo" },
  { name: "Sparkling water", price: "$4.00", owner: "Shared" },
]

export default async function TabPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = await params

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8 lg:px-8">
        <header className="flex flex-col gap-3 border-b border-border/70 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">Smart tab</Badge>
            <Badge>Live bill</Badge>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Table payment</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Guests can review the bill, split items, and settle the tab without
            needing to understand the rest of the system.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(17rem,0.7fr)]">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-4 w-4 text-primary" />
                Order {orderId}
              </CardTitle>
              <CardDescription>
                Demo table 4, server Sarah, 3 items claimed.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {orderItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-background/40 px-4 py-3"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.owner}</p>
                  </div>
                  <p className="font-medium">{item.price}</p>
                </div>
              ))}
              <div className="rounded-lg border border-dashed border-primary/40 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
                Total due includes tax and tip, but the MVP keeps settlement
                logic visual instead of transactional.
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-primary" />
                Payment state
              </CardTitle>
              <CardDescription>
                The finish line is a confirmation screen, not a wallet journey.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-border/60 bg-background/40 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  Group split
                </div>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  $42.00
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  One payment flow, one receipt, no hidden branches.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Button className="w-full">
                  Confirm payment
                  <CheckCircle2 className="h-4 w-4" />
                </Button>
                <Link href="/dashboard" className={buttonVariants({ variant: "outline", className: "w-full" })}>
                  Back to dashboard
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
