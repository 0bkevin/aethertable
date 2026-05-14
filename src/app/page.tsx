import Link from "next/link"
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CircleDollarSign,
  QrCode,
  ReceiptText,
  ShieldCheck,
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

const demoMetrics = [
  { label: "Connected merchants", value: "1", detail: "Demo Clover account" },
  { label: "Bills in flight", value: "3", detail: "Active smart tab sessions" },
  { label: "Treasury float", value: "$12,480", detail: "Pending settlement" },
]

const flowSteps = [
  {
    icon: ShieldCheck,
    title: "Merchant setup",
    text: "A merchant sees a simple dashboard and a clear Clover connection state.",
  },
  {
    icon: ReceiptText,
    title: "Revenue capture",
    text: "Webhook events become a plain operational queue, not a crypto workflow.",
  },
  {
    icon: QrCode,
    title: "Table payment",
    text: "Guests open a smart tab, review the bill, and split only what they owe.",
  },
  {
    icon: CircleDollarSign,
    title: "Treasury view",
    text: "Owners track settlement, tips, and tax float in one place.",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
          <div className="space-y-1">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
              AetherTable MVP
            </p>
            <h1 className="text-xl font-semibold">Clover revenue, simplified.</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">Fuji testnet ready</Badge>
            <Badge variant="secondary">Merchant dashboard</Badge>
            <Badge>Simple demo</Badge>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.8fr)]">
          <Card className="overflow-hidden">
            <CardHeader className="space-y-4 border-b border-border/60 pb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Minimal operational flow for merchants, staff, and diners
              </div>
              <div className="space-y-4">
                <CardTitle className="text-4xl leading-tight sm:text-5xl">
                  AetherTable turns Clover activity into a live treasury view.
                </CardTitle>
                <CardDescription className="max-w-2xl text-base leading-7">
                  This MVP keeps the surface area small. Merchants get one
                  dashboard, diners get one tab, and webhook health stays
                  visible without exposing unnecessary infrastructure.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 pt-6 sm:grid-cols-3">
              {demoMetrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-border/60 bg-background/40 p-4">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight">{metric.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{metric.detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Banknote className="h-4 w-4 text-primary" />
                Live status
              </CardTitle>
              <CardDescription>
                The demo is intentionally small and predictable.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  ["Clover webhook", "Accepting demo events"],
                  ["Merchant dashboard", "Available"],
                  ["Smart tab", "Route live"],
                  ["Ops console", "New"],
                  ["Health check", "OK"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 rounded-md border border-border/60 px-3 py-2">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 pt-2">
              <Link href="/dashboard" className={buttonVariants({ className: "w-full" })}>
                Open dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tab/demo-order"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                View smart tab
              </Link>
              <Link
                href="/ops"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                Open ops console
              </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {flowSteps.map((step) => {
            const Icon = step.icon
            return (
              <Card key={step.title} size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="h-4 w-4 text-primary" />
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-6">
                    {step.text}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </section>
      </div>
    </main>
  )
}
