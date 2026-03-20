# Trader Joe Auto Pools (LFJ) Technical Specification

## Protocol Overview
LFJ, formerly known as Trader Joe, is a decentralized exchange on the Avalanche blockchain. The protocol uses a Liquidity Book (LB) design, which discretizes liquidity into price bins. Auto Pools are automated liquidity management vaults built on top of this Liquidity Book. They function as yield-bearing tokens that represent a share in a managed liquidity position.

Auto Pools remove the need for manual position management by automatically rebalancing liquidity across price bins. This ensures that liquidity remains concentrated around the active market price, maximizing fee capture for depositors.

## Capabilities
*   **Automated Rebalancing:** The protocol moves liquidity to active price bins as the market price fluctuates.
*   **Autocompounding:** Trading fees earned by the pool are automatically reinvested into the position.
*   **Yield Optimization:** Liquidity is concentrated in narrow ranges to capture higher volume and fees compared to traditional AMMs.
*   **Simplified UX:** Users deposit assets into a single vault rather than managing individual price bins or ranges.
*   **Multiple Strategies:** Different Auto Pools can employ various strategies, such as "Market Making" for stable pairs or "Wide" for volatile assets.

## Limitations and Risks
*   **Impermanent Loss (IL):** While Auto Pools manage liquidity ranges, they do not eliminate IL. Significant price divergence can still result in losses relative to holding the assets.
*   **Strategy Dependency:** Performance depends on the effectiveness of the rebalancing algorithm and the frequency of updates.
*   **Smart Contract Risk:** As with any DeFi protocol, there is a risk of bugs or exploits in the vault or underlying Liquidity Book contracts.
*   **Management Fees:** Some Auto Pools may charge management or performance fees that impact net returns.

## Architecture (V2.2)
The V2.2 architecture introduces several improvements to the Liquidity Book, including:
*   **Hooks:** Allows for custom logic to be executed during swaps or liquidity changes.
*   **Improved Gas Efficiency:** Optimized contract interactions for lower transaction costs.
*   **Flexible Fee Structures:** Dynamic fees that adjust based on market volatility.

Auto Pools interact with the `LBRouter` and `LBFactory` to manage positions. Each Auto Pool is a separate ERC20-compliant vault contract.

## Fuji Testnet Details
The following V2.2 contract addresses are deployed on the Avalanche Fuji Testnet:

| Contract | Address |
| :--- | :--- |
| **LBFactory** | `0xb43120c4745967fa9b93E79C149E66B0f2D6Fe0c` |
| **LBRouter** | `0x18556DA13313f3532c54711497A8FedAC273220E` |
| **LBQuoter** | `0x9A550a522BBaDFB69019b0432800Ed17855A51C3` |
| **LBHooksManager** | `0x3A8E1Be95467690F7C592B596e42d11b3710c633` |

## Integration Guide (Ethers.js)
To interact with the Liquidity Book via the `LBRouter`, use the following pattern. This example demonstrates how to add liquidity to a standard LB pair, which is the underlying mechanism for Auto Pools.

```javascript
const { ethers } = require("ethers");

// LBRouter V2.2 ABI (Partial)
const LB_ROUTER_ABI = [
  "function addLiquidity(tuple(address tokenX, address tokenY, uint256 binStep, uint256 amountX, uint256 amountY, uint256 amountXMin, uint256 amountYMin, uint256 activeIdDesired, uint256 idSlippage, int256[] deltaIds, uint256[] distributionX, uint256[] distributionY, address to, address refundTo, uint256 deadline)) external returns (uint256[] liquidityMinted)"
];

async function addLiquidityExample() {
  const provider = new ethers.providers.JsonRpcProvider("https://api.avax-test.network/ext/bc/C/rpc");
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  const router = new ethers.Contract("0x18556DA13313f3532c54711497A8FedAC273220E", LB_ROUTER_ABI, wallet);

  const liquidityParams = {
    tokenX: "0x...", // Address of Token X
    tokenY: "0x...", // Address of Token Y
    binStep: 10,
    amountX: ethers.utils.parseUnits("10", 18),
    amountY: ethers.utils.parseUnits("10", 18),
    amountXMin: 0,
    amountYMin: 0,
    activeIdDesired: 8388608, // Example active bin ID
    idSlippage: 5,
    deltaIds: [0],
    distributionX: [ethers.utils.parseUnits("1", 18)],
    distributionY: [ethers.utils.parseUnits("1", 18)],
    to: wallet.address,
    refundTo: wallet.address,
    deadline: Math.floor(Date.now() / 1000) + 3600
  };

  const tx = await router.addLiquidity(liquidityParams);
  await tx.wait();
  console.log("Liquidity added:", tx.hash);
}
```

## Documentation Links
*   **LFJ Developer Docs:** [https://developers.lfj.gg/](https://developers.lfj.gg/)
*   **Deployment Addresses:** [https://developers.lfj.gg/deployment-addresses/avalanche](https://developers.lfj.gg/deployment-addresses/avalanche)
*   **Liquidity Book Whitepaper:** [https://github.com/traderjoe-xyz/joe-whitepaper](https://github.com/traderjoe-xyz/joe-whitepaper)
