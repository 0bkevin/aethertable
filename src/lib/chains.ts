import { avalancheFuji } from "@reown/appkit/networks"

export const defaultChain = avalancheFuji

export const supportedChains = [defaultChain] as const

export const avalancheFujiSummary = {
  id: defaultChain.id,
  name: defaultChain.name,
  rpcUrl: defaultChain.rpcUrls.default.http[0],
  explorerUrl: defaultChain.blockExplorers?.default.url,
} as const
