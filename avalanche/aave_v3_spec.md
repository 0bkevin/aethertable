# Aave V3 Technical Specification (Avalanche)

## Protocol Overview
Aave V3 is a decentralized non-custodial liquidity protocol that allows users to participate as suppliers or borrowers. Suppliers provide liquidity to the market to earn a passive income, while borrowers are able to borrow in an overcollateralized (perpetually) or undercollateralized (one-block flash loan) fashion.

The Avalanche deployment leverages the network's high throughput and low latency to provide a seamless lending experience.

## Capabilities
Aave V3 introduces several advanced features:

- **Efficiency Mode (e-Mode):** Allows borrowers to maximize their borrowing power when collateral and borrowed assets are correlated in price (e.g., stablecoins).
- **Isolation Mode:** New assets can be listed as isolated, allowing them to be used as collateral with specific debt ceilings to mitigate protocol risk.
- **Siloed Borrowing:** Assets with high volatility can be listed as siloed, meaning they cannot be borrowed alongside other assets.
- **Flash Loans:** Enables users to borrow any amount of assets without collateral, provided the liquidity is returned within the same transaction.
- **Supply and Borrow Caps:** Governance can set limits on the total amount of an asset that can be supplied or borrowed to manage risk.
- **Granular Risk Management:** Improved risk parameters for each asset, including liquidation thresholds and loan-to-value ratios.

## Limitations
- **Overcollateralization:** Most borrowing requires providing more collateral than the value of the borrowed asset.
- **Liquidation Risk:** If the value of collateral falls below the liquidation threshold, the position can be liquidated.
- **Asset Restrictions:** Assets in Isolation Mode have limited borrowing power and cannot be used as collateral for all assets.
- **Gas Costs:** While lower on Avalanche than Ethereum, complex transactions like flash loans still incur significant gas fees.
- **Oracle Dependency:** The protocol relies on Chainlink price feeds, making it susceptible to oracle failures or manipulation if not properly managed.

## Fuji Testnet Details
For development and testing on the Avalanche Fuji Testnet:

- **Chain ID:** 43113
- **Network Name:** Avalanche Fuji Testnet
- **Currency Symbol:** AVAX
- **PoolAddressesProvider:** `0x177570F99839f433242846021119332F10f10184`
- **Pool:** `0x794a61358D6845594F94dc1DB02A252b5b4814aD`
- **WAVAX Gateway:** `0x2D69308199C53456D1d997843063cE29a3059e6a`

## Integration Guide

### SDK Installation
Install the necessary Aave SDK packages and dependencies:

```bash
npm install @aave/contract-helpers @aave/math-utils ethers
```

### Basic TypeScript Example (Supply)
The following example demonstrates how to supply USDC to the Aave V3 Pool on Avalanche Fuji.

```typescript
import { ethers } from 'ethers';
import { Pool, EthereumTransactionTypeExtended } from '@aave/contract-helpers';

async function supplyAsset() {
  // Setup provider and signer
  const provider = new ethers.providers.JsonRpcProvider('https://api.avax-test.network/ext/bc/C/rpc');
  const privateKey = 'YOUR_PRIVATE_KEY';
  const wallet = new ethers.Wallet(privateKey, provider);

  // Aave V3 Fuji Addresses
  const poolAddress = '0x794a61358D6845594F94dc1DB02A252b5b4814aD';
  const usdcAddress = '0x5425890298aed601595a70AB815c96711a31Bc65'; // Fuji USDC

  // Initialize Pool
  const pool = new Pool(provider, {
    POOL: poolAddress,
    WETH_GATEWAY: '0x2D69308199C53456D1d997843063cE29a3059e6a',
  });

  // Prepare supply transaction
  const txs: EthereumTransactionTypeExtended[] = await pool.supply({
    user: wallet.address,
    reserve: usdcAddress,
    amount: '1000000', // 1 USDC (6 decimals)
  });

  // Execute transactions (Approval + Supply)
  for (const tx of txs) {
    const extendedTxData = await tx.tx();
    const { from, ...txData } = extendedTxData;
    const signerTx = await wallet.sendTransaction(txData);
    console.log('Transaction sent:', signerTx.hash);
    await signerTx.wait();
  }
}
```

## Documentation Links
- [Aave Developer Documentation](https://docs.aave.com/developers/)
- [Aave V3 Core GitHub](https://github.com/aave/aave-v3-core)
- [Aave Address Book](https://github.com/bgd-labs/aave-address-book)
- [Avalanche Fuji Explorer](https://testnet.snowtrace.io/)
