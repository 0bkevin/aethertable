# Thirdweb Payment Splitter Specification

## Protocol Overview
The Thirdweb Split contract is a custom Solidity implementation of a payment splitter. It allows for the automated distribution of native tokens (AVAX) and ERC-20 tokens among multiple recipients based on predefined percentage shares. This protocol serves as an on-chain escrow and revenue-sharing mechanism, ensuring transparent and trustless payouts.

## Capabilities
- **Multi-Recipient Distribution**: Supports an arbitrary number of recipient addresses.
- **Percentage-Based Shares**: Each recipient is assigned a specific share of the total funds.
- **Native and ERC-20 Support**: Handles both the native gas token (AVAX) and standard ERC-20 tokens.
- **Pull-Based Payouts**: Recipients can withdraw their allocated funds at any time, reducing gas overhead for the sender.
- **On-Chain Transparency**: All shares and distributions are recorded on the blockchain for public verification.

## Limitations
- **Immutable Shares**: Once the Split contract is deployed, the recipient addresses and their respective shares cannot be modified.
- **Gas Costs**: While the pull-based model is efficient, recipients must pay gas to claim their funds.
- **No Automated Reinvestment**: Funds sit in the contract until manually claimed by the recipients.

## Fuji Testnet Details
- **Network Name**: Avalanche Fuji Testnet
- **Chain ID**: 43113
- **RPC URL**: `https://api.avax-test.network/ext/bc/C/rpc`
- **Currency Symbol**: AVAX
- **Block Explorer**: `https://testnet.snowtrace.io/`

## Integration Guide

### SDK Installation
Install the necessary dependencies using npm or yarn:

```bash
npm install @thirdweb-dev/sdk ethers@5
```

### TypeScript Example: Deploying a Split Contract
The following example demonstrates how to deploy a new Split contract using the Thirdweb SDK.

```typescript
import { ThirdwebSDK } from "@thirdweb-dev/sdk";

async function deploySplitContract() {
  // Initialize the SDK on Fuji Testnet
  const sdk = ThirdwebSDK.fromPrivateKey(
    process.env.PRIVATE_KEY as string,
    "avalanche-fuji"
  );

  const recipients = [
    {
      address: "0x123...", // Recipient 1
      sharesBps: 5000,     // 50% (Basis points: 100 = 1%)
    },
    {
      address: "0x456...", // Recipient 2
      sharesBps: 5000,     // 50%
    },
  ];

  try {
    const contractAddress = await sdk.deployer.deploySplit({
      name: "Revenue Splitter",
      recipients: recipients,
    });

    console.log("Split contract deployed at:", contractAddress);
  } catch (error) {
    console.error("Deployment failed:", error);
  }
}

deploySplitContract();
```

## Documentation Links
- [Thirdweb Split Contract Overview](https://portal.thirdweb.com/contracts/design-docs/split)
- [Thirdweb TypeScript SDK Reference](https://portal.thirdweb.com/typescript/v3)
- [Avalanche Fuji Testnet Documentation](https://docs.avax.network/build/avalanche-fuji-testnet)
