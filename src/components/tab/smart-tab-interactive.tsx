"use client"

import { useState, useEffect } from "react"
import { Check, CreditCard, Sparkles } from "lucide-react"
import { useAppKit, useAppKitAccount } from "@reown/appkit/react"
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { parseUnits } from "viem"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

const ERC20_ABI = [
  {
    type: "function",
    name: "transfer",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "amount", type: "uint256" }
    ],
    outputs: [{ type: "bool" }],
    stateMutability: "nonpayable"
  }
] as const

const FUJI_USDC_ADDRESS = "0x5425890298aed601595a70AB815c96711a31Bc65"

interface OrderItem {
  id: string
  name: string
  price: number
  claimedByMe: boolean
  claimedByOther: boolean
}

interface SmartTabProps {
  orderId: string
  merchantId: string
  merchantWalletAddress: string
}

export function SmartTabInteractive({ orderId, merchantId, merchantWalletAddress }: SmartTabProps) {
  const [items, setItems] = useState<OrderItem[]>([
    { id: "1", name: "Wagyu Burger", price: 2400, claimedByMe: false, claimedByOther: false },
    { id: "2", name: "Truffle Fries", price: 1200, claimedByMe: false, claimedByOther: true },
    { id: "3", name: "Craft IPA", price: 800, claimedByMe: false, claimedByOther: false },
    { id: "4", name: "Craft IPA", price: 800, claimedByMe: false, claimedByOther: false },
    { id: "5", name: "Sparkling Water", price: 400, claimedByMe: false, claimedByOther: false },
  ])

  const [isPaying, setIsPaying] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [isVIP, setIsVIP] = useState(false)

  const { open } = useAppKit()
  const { isConnected } = useAppKitAccount()
  const { writeContract, data: txHash, isPending: isTxPending } = useWriteContract()
  const { isLoading: isTxConfirming, isSuccess: isTxSuccess } = useWaitForTransactionReceipt({ hash: txHash })

  useEffect(() => {
    if (isTxSuccess) {
      setIsVIP(true)
    }
  }, [isTxSuccess])

  const handleStake = async () => {
    if (!isConnected) {
      await open()
      return
    }

    writeContract({
      address: FUJI_USDC_ADDRESS,
      abi: ERC20_ABI,
      functionName: "transfer",
      args: [merchantWalletAddress as `0x${string}`, parseUnits("50", 6)],
    })
  }

  const toggleClaim = (id: string) => {
    setItems(items.map(item => {
      if (item.id === id && !item.claimedByOther) {
        return { ...item, claimedByMe: !item.claimedByMe }
      }
      return item
    }))
  }

  const mySubtotal = items.filter(i => i.claimedByMe).reduce((sum, i) => sum + i.price, 0)
  const loyaltyDiscount = isVIP && mySubtotal > 0 ? Math.round(mySubtotal * 0.15) : 0
  const taxableSubtotal = mySubtotal - loyaltyDiscount
  const tax = Math.round(taxableSubtotal * 0.08)
  const suggestedTip = Math.round(mySubtotal * 0.20)
  const myTotal = taxableSubtotal + tax + suggestedTip

  const handlePay = async () => {
    if (myTotal === 0) return
    setIsPaying(true)

    try {
      const payload = {
        merchants: {
          [merchantId]: [
            {
              objectId: `P:ST_${orderId}_${Date.now()}`,
              type: "CREATE",
              ts: Date.now(),
              amount: myTotal,
              tipAmount: suggestedTip,
            }
          ]
        }
      }

      const res = await fetch("/api/webhooks/clover", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Internal-Demo-Skip-Sig": "true" 
        },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        setPaymentSuccess(true)
        setItems(items.map(item => item.claimedByMe ? { ...item, claimedByMe: false, claimedByOther: true } : item))
      }
    } catch (error) {
      console.error("Payment failed", error)
    } finally {
      setIsPaying(false)
    }
  }

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(cents / 100)
  }

  if (paymentSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto shadow-lg border-green-100">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
            <Check className="w-6 h-6" />
          </div>
          <CardTitle>Payment Successful!</CardTitle>
          <CardDescription>Your share of the bill is settled.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground mb-6">
            The tip has been automatically routed to your server&apos;s yield-bearing vault.
          </p>
          <Button variant="outline" className="w-full" onClick={() => setPaymentSuccess(false)}>
            View Remaining Tab
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>AetherTable</CardTitle>
            <CardDescription>Table 4 • Server: Sarah</CardDescription>
          </div>
          <Badge variant="outline" className="font-mono bg-muted/50">
            #{orderId.substring(0, 5)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!isVIP ? (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-semibold flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-primary" />
                Stake-to-Eat Loyalty
              </h4>
              <p className="text-sm text-muted-foreground">
                Stake $50 USDC in the restaurant&apos;s pool to instantly unlock a permanent 15% VIP discount.
              </p>
            </div>
            <Button 
              size="sm" 
              variant="default" 
              className="shrink-0 whitespace-nowrap w-full sm:w-auto"
              onClick={handleStake}
              disabled={isTxPending || isTxConfirming}
            >
              {isTxPending || isTxConfirming ? "Confirming..." : (!isConnected ? "Connect to Stake" : "Stake $50 USDC")}
            </Button>
          </div>
        ) : (
          <div className="bg-primary border border-primary rounded-lg p-3 flex items-center justify-between text-primary-foreground shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-full">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-sm">VIP Member (Staked)</span>
            </div>
            <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded">15% Off Total</span>
          </div>
        )}

        <div>
          <h3 className="text-sm font-medium mb-3 text-muted-foreground uppercase tracking-wider">Tap to claim your items</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div 
                key={item.id}
                onClick={() => !item.claimedByOther && toggleClaim(item.id)}
                className={`
                  flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer select-none
                  ${item.claimedByOther ? 'bg-muted/50 border-transparent opacity-60 cursor-not-allowed' : ''}
                  ${item.claimedByMe ? 'border-primary bg-primary/5 shadow-sm' : 'hover:border-primary/30'}
                  ${!item.claimedByMe && !item.claimedByOther ? 'bg-background' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-5 h-5 rounded border flex items-center justify-center
                    ${item.claimedByMe ? 'bg-primary border-primary text-primary-foreground' : 'border-input'}
                    ${item.claimedByOther ? 'bg-muted border-transparent text-muted-foreground' : ''}
                  `}>
                    {(item.claimedByMe || item.claimedByOther) && <Check className="w-3 h-3" />}
                  </div>
                  <span className={item.claimedByOther ? 'line-through' : 'font-medium'}>
                    {item.name}
                  </span>
                </div>
                <span className="font-mono text-sm">
                  {formatCurrency(item.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Your Subtotal</span>
            <span className="font-mono">{formatCurrency(mySubtotal)}</span>
          </div>
          {isVIP && loyaltyDiscount > 0 && (
            <div className="flex justify-between text-primary font-medium">
              <span>VIP Discount (15%)</span>
              <span className="font-mono">-{formatCurrency(loyaltyDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between text-muted-foreground">
            <span>Tax (8%)</span>
            <span className="font-mono">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Suggested Tip (20%)</span>
            <span className="font-mono">{formatCurrency(suggestedTip)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-bold text-lg">
            <span>Your Total</span>
            <span className="font-mono">{formatCurrency(myTotal)}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full h-12 text-lg" 
          disabled={myTotal === 0 || isPaying}
          onClick={handlePay}
        >
          {isPaying ? "Processing..." : (
            <>
              <CreditCard className="w-5 h-5 mr-2" />
              Pay {formatCurrency(myTotal)}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
