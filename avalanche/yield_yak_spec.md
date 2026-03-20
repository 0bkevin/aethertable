# Yield Yak Technical Specification

## Protocol Overview
Yield Yak is an auto-compounding yield optimizer on the Avalanche network. It automates the process of harvesting rewards from various DeFi protocols (DEXs, lending platforms, etc.) and reinvesting them back into the original pool to maximize returns through compounding.

### Core Architecture
- **YakStrategies**: The primary building blocks. Each strategy is a standalone contract that manages deposits for a specific farm.
- **YakSwap**: A zero-fee DEX aggregator integrated into the reinvestment logic to ensure rewards are swapped at the best possible price.
- **YRT (Yield Yak Receipt Tokens)**: When users deposit into a strategy, they receive YRT shares representing their portion of the pool. The value of these shares increases relative to the underlying asset as rewards are compounded.

---

## Capabilities
- **Auto-Compounding**: Automatically harvests and reinvests rewards multiple times daily.
- **DEX Aggregation**: Uses YakSwap to optimize reward swaps across multiple liquidity sources.
- **Socialized Gas Costs**: Gas costs for compounding are shared across all depositors in a pool.
- **Permissionless Reinvesting**: Anyone can trigger the `reinvest()` function, though it is typically handled by the community.
- **DEX Swaps**: Provides a high-performance DEX aggregator (YakRouter) for general token swaps on Avalanche.

---

## Limitations
- **No Official SDK**: There is no high-level SDK (npm package) for Yield Yak. Developers must interact directly with smart contracts using Ethers.js or similar libraries.
- **`onlyEOA` Restriction**: Most strategies include a `require(tx.origin == msg.sender)` check. This prevents smart contracts (including multisigs like Gnosis Safe) from depositing or withdrawing directly.
- **No Fuji Testnet Deployment**: Yield Yak does not maintain a deployment on the Avalanche Fuji testnet. Development and testing must be performed on a mainnet fork.
- **Dynamic Addresses**: Strategy addresses are not fixed and must be discovered via the UI, registry, or on-chain queries.
- **Manual Approval**: Users must manually approve the strategy to spend their deposit tokens before calling `deposit()`.

---

## Fuji Testnet Details
**Yield Yak is NOT deployed on Fuji Testnet (Chain ID 43113).**

### Recommended Testing Workflow
Since no testnet contracts exist, developers should use a **Mainnet Fork**:
1. Use Hardhat or Foundry to fork Avalanche Mainnet (Chain ID 43111).
2. Interact with real strategy addresses.
3. Use `impersonateAccount` to test with existing whale positions if needed.

### Mainnet Reference Addresses
| Contract | Address |
| --- | --- |
| **YakRouter** (Avalanche) | `0xC4729E56b831d74bBc18797e0e17A295fA77488c` |
| **YAK Token** | `0x59414b3089ce2AF0010e7523Dea7E2b35d776ec7` |

---

## Integration Guide (Ethers.js)

### 1. Deposit Flow
To deposit into a Yield Yak strategy, you must first approve the strategy to spend your tokens.

```javascript
const strategyAddress = "0x..."; // Target YakStrategy address
const depositTokenAddress = await strategy.depositToken();

// 1. Approve Strategy
const tokenContract = new ethers.Contract(depositTokenAddress, ERC20_ABI, signer);
await tokenContract.approve(strategyAddress, ethers.constants.MaxUint256);

// 2. Deposit
const strategyContract = new ethers.Contract(strategyAddress, YAK_STRATEGY_ABI, signer);
const amount = ethers.utils.parseUnits("10.0", 18);
await strategyContract.deposit(amount);
```

### 2. Withdrawal Flow
Withdrawals are performed by burning YRT shares to receive the underlying asset.

```javascript
// 1. Get share balance
const shares = await strategyContract.balanceOf(userAddress);

// 2. Withdraw
await strategyContract.withdraw(shares);
```

### 3. Querying Position Value
```javascript
const shares = await strategyContract.balanceOf(userAddress);
const underlyingValue = await strategyContract.getDepositTokensForShares(shares);
console.log(`Current Value: ${ethers.utils.formatUnits(underlyingValue, 18)}`);
```

---

## Documentation Links
- [Official Documentation](https://docs.yieldyak.com/)
- [Developer Integrations](https://docs.yieldyak.com/for-developers/integrations)
- [Smart Contracts GitHub](https://github.com/yieldyak/smart-contracts)
- [YakSwap Aggregator GitHub](https://github.com/yieldyak/yak-aggregator)
- [Yield Yak App](https://yieldyak.com/)
