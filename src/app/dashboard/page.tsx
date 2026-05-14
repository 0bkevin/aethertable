import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  CircleDollarSign,
  PlugZap,
  QrCode,
  ReceiptText,
  Sparkles,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const queue = [
  {
    id: "evt_1024",
    label: "payment.created",
    state: "stored",
    amount: "$184.20",
  },
  {
    id: "evt_1025",
    label: "order.updated",
    state: "ready",
    amount: "$76.00",
  },
  {
    id: "evt_1026",
    label: "tip.recorded",
    state: "queued",
    amount: "$34.00",
  },
]

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-border/70 pb-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Merchant control plane
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Dashboard
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground">
              A compact snapshot of Clover status, queued events, and the tab
              experience customers use to settle a bill.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Connected</Badge>
            <Badge variant="secondary">Demo merchant</Badge>
            <Badge>Fuji 43113</Badge>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Daily sales", "$12,480", "Up 8.2% from yesterday", Sparkles],
            ["Pending settlement", "$4,920", "Three authorizations in queue", CircleDollarSign],
            ["Tip vault", "$310", "Employee balances updated", ReceiptText],
            ["Webhook health", "OK", "Last event received 2m ago", BellRing],
          ].map(([label, value, detail, Icon]) => (
            <Card key={label as string} size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-4 w-4 text-primary" />
                  {label as string}
                </CardTitle>
                <CardDescription>{detail as string}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight">
                  {value as string}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlugZap className="h-4 w-4 text-primary" />
                Clover event queue
              </CardTitle>
              <CardDescription>
                Simple, readable event history for the MVP.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-lg border border-border/60 bg-background/40 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.id}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{item.state}</Badge>
                    <span className="text-sm font-medium">{item.amount}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-4 w-4 text-primary" />
                Quick actions
              </CardTitle>
              <CardDescription>
                The two routes that matter in this MVP.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/tab/demo-order" className={buttonVariants({ className: "w-full" })}>
                Open smart tab
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/ops"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                Open ops console
              </Link>
              <Link
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                View health JSON
              </Link>
              <div className="rounded-lg border border-border/60 bg-background/40 p-4 text-sm text-muted-foreground">
                This dashboard is a demo control surface. It shows the intended
                flow without requiring Clover OAuth, on-chain wallets, or a
                database seed.
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
