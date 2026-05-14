"use client"

import { AppKitButton, useAppKitAccount, useAppKitNetwork } from "@reown/appkit/react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function WalletConsole() {
  const { address, isConnected, status } = useAppKitAccount()
  const { caipNetwork } = useAppKitNetwork()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet foundation</CardTitle>
        <CardDescription>
          Reown AppKit + Wagmi configured for Avalanche Fuji.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={isConnected ? "default" : "secondary"}>
            {isConnected ? "Connected" : "Ready to connect"}
          </Badge>
          <Badge variant="outline">{caipNetwork?.name ?? "Avalanche Fuji"}</Badge>
        </div>
        <AppKitButton />
        <Separator />
        <dl className="grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Connection status</dt>
            <dd className="font-medium capitalize">{status}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Address</dt>
            <dd className="max-w-[18rem] truncate font-mono text-xs">
              {address ?? "Not connected"}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  )
}
