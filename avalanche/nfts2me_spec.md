# NFTs2Me Technical Specification

## Protocol Overview
NFTs2Me is a multichain platform for creating, deploying, and managing NFT collections. It focuses on three pillars: creation (artwork and metadata), deployment (smart contracts), and administration (community and minting management). The protocol is designed to be user-friendly and often no-code, allowing creators to launch NFT loyalty programs and digital assets without deep technical knowledge.

## Capabilities
- **ERC-721 and ERC-1155 Support**: Full support for standard NFT types on Avalanche.
- **Generative Art Tool**: Built-in tool for creating artwork and metadata from layers.
- **AI Image Generation**: Integration for generating NFT art using AI.
- **Free IPFS Hosting**: Metadata and assets are hosted on IPFS for free.
- **Advanced Minting Phases**: Support for public minting, whitelists (pre-sale), and closed phases.
- **Soulbound Tokens**: Option to create non-transferable NFTs for loyalty or identity.
- **On-Chain Affiliation**: Built-in system for referral-based minting.
- **Custom Payment Options**: Minting can be priced in native AVAX or specific ERC-20 tokens.
- **Airdrops and Batch Minting**: Tools for sending NFTs directly to user wallets.
- **Upgradable Contracts**: Contracts can be updated to add features or fix issues after deployment.

## Limitations
- **Custom Logic**: While advanced options exist, highly bespoke smart contract logic outside the provided templates may require manual development.
- **Dashboard Dependency**: Some management features are most easily accessed through the NFTs2Me dashboard rather than direct contract interaction.
- **Platform Fees**: While the core service is free, certain advanced features or high-volume minting may involve small platform fees.

## Fuji Testnet Details
NFTs2Me fully supports the Avalanche Fuji Testnet for testing and development.
- **Network Name**: Avalanche Fuji Testnet
- **Chain ID**: 43113
- **Currency**: AVAX
- **Explorer**: [Snowtrace Fuji](https://testnet.snowtrace.io/)

## Integration Guide
### No-Code Dashboard
The primary way to use NFTs2Me is through their web-based dashboard. This interface handles the entire lifecycle from art generation to contract deployment and minting page setup.
- **URL**: [https://nfts2me.com/app/](https://nfts2me.com/app/)

### Python SDK and Automation
For developers looking to automate minting or management, Python can be used with standard libraries like `web3.py` to interact with the deployed contracts. Community scripts and tools are also available for batch operations and custom minting bots.
- **Automation**: Use `web3.py` to call the `mint` or `airdrop` functions on the deployed contract address.
- **Metadata**: Automate metadata generation and IPFS uploads using Python scripts before deploying via the dashboard.

## Documentation Links
- **Official Documentation**: [https://docs.nfts2me.com/](https://docs.nfts2me.com/)
- **Main Website**: [https://nfts2me.com/](https://nfts2me.com/)
- **GitHub**: [https://github.com/nfts2me](https://github.com/nfts2me)
