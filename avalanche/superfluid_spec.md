# Superfluid Technical Specification

## Protocol Overview
Superfluid is a smart contract framework for real-time token streaming on EVM-compatible blockchains. It enables "Constant Flow Agreements" (CFA) where tokens move from a sender to a receiver every second. This happens without requiring multiple transactions, making it perfect for payroll, subscriptions, and rewards.

## Capabilities
- **Real-time streaming**: Tokens flow continuously every second.
- **Single transaction setup**: Once a flow starts, it continues until stopped or the sender runs out of funds.
- **Composable**: Streams can be redirected or used as collateral in other DeFi protocols.
- **No locking**: Funds stay in the sender's wallet until they flow to the receiver.

## Limitations
- **Solvency**: If a sender's balance hits zero, the stream stops.
- **Super Tokens**: Only "Super Tokens" (ERC-777 or wrapped ERC-20) can be streamed.
- **Gas**: Starting, stopping, or updating a flow requires gas.

## Fuji Testnet Details
- **Chain ID**: 43113
- **CFAv1Forwarder Address**: `0xcfA132E353cB4E398080B9700609bb008eceB125`

## Integration Guide

### SDK Installation
Install the core SDK and ethers:
```bash
npm install @superfluid-finance/sdk-core ethers
```

### TypeScript Example: Creating a Flow
This example shows how to create a flow using the Superfluid SDK.

```typescript
import { Framework } from "@superfluid-finance/sdk-core";
import { ethers } from "ethers";

async function createFlow() {
  const provider = new ethers.providers.JsonRpcProvider("https://api.avax-test.network/ext/bc/C/rpc");
  
  const sf = await Framework.create({
    chainId: 43113,
    provider
  });

  const signer = new ethers.Wallet("YOUR_PRIVATE_KEY", provider);

  // fDAIx address on Fuji (verify on Superfluid Console)
  const fDAIxAddress = "0x364069390a280962769e898B24174CC2Ec49F628";

  const createFlowOperation = sf.cfaV1.createFlow({
    receiver: "0xRECEIVER_ADDRESS",
    superToken: fDAIxAddress,
    flowRate: "1000000000" // amount in wei per second
  });

  console.log("Creating flow...");
  const result = await createFlowOperation.exec(signer);
  const receipt = await result.wait();
  console.log("Flow created! Hash:", receipt.transactionHash);
}
```

## Documentation Links
- [Superfluid Docs](https://docs.superfluid.finance/)
- [CFAv1Forwarder Reference](https://docs.superfluid.finance/docs/technical-reference/CFAv1Forwarder)
- [Superfluid Console](https://console.superfluid.finance/)
