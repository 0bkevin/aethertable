import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  Clock3,
  DatabaseZap,
  FileClock,
  ShieldAlert,
  Workflow,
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

const alerts = [
  {
    title: "Webhook lag",
    detail: "4 Clover events waiting for inspection",
    tone: "Investigate within 15m",
  },
  {
    title: "Settlement drift",
    detail: "$120 difference between auths and captured totals",
    tone: "Auto-clear if matched",
  },
  {
    title: "Tip vault sync",
    detail: "Employee balance updates last refreshed 9 minutes ago",
    tone: "Normal",
  },
]

const playbook = [
  "Confirm the event arrived with a signed Clover payload.",
  "Check the matching merchant record and active order state.",
  "Review the affected payment, then mark the event resolved.",
  "Keep the audit note short and move on to the next item.",
]

export default function OpsPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-border/70 pb-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Operator console
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Ops panel
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground">
              A compact triage page for webhook issues, settlement mismatches,
              and the small operational tasks that keep the demo moving.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Fuji 43113</Badge>
            <Badge variant="secondary">Audit ready</Badge>
            <Badge>3 open items</Badge>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)]">
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader className="space-y-3">
              <CardTitle className="flex items-center gap-2">
                <Workflow className="h-4 w-4 text-primary" />
                Active queue
              </CardTitle>
              <CardDescription>
                The current items are intentionally boring. That keeps the
                operator surface readable under pressure.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-lg border border-border/60 bg-background/40 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-primary" />
                      <p className="font-medium">{item.title}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                  <Badge variant="outline">{item.tone}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" />
                Operator notes
              </CardTitle>
              <CardDescription>
                Tiny instructions for the next person who opens this page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {playbook.map((item, index) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-md border border-border/60 px-3 py-2"
                  >
                    <span className="text-sm font-medium text-primary">
                      0{index + 1}
                    </span>
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-3 rounded-lg border border-dashed border-border/60 bg-background/40 p-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-primary" />
                  Most recent event: 2 minutes ago
                </div>
                <div className="flex items-center gap-2">
                  <DatabaseZap className="h-4 w-4 text-primary" />
                  Persistence check: healthy
                </div>
                <div className="flex items-center gap-2">
                  <FileClock className="h-4 w-4 text-primary" />
                  Audit note count: 12
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Card size="sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarClock className="h-4 w-4 text-primary" />
                Today&apos;s checkpoint
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm leading-6">
                Review Clover events, clear the settlement mismatch, and leave
                the queue empty before the day closes.
              </CardDescription>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-primary" />
                Escalation rule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm leading-6">
                If a payment is unverified after two checks, pause the queue and
                log the merchant id before moving on.
              </CardDescription>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Workflow className="h-4 w-4 text-primary" />
                Next action
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <CardDescription className="text-sm leading-6">
                Use the dashboard to re-open the smart tab if you need a live
                end-to-end trace.
              </CardDescription>
              <Link
                href="/dashboard"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                Back to dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
