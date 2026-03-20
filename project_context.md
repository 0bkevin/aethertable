# AetherTable Project Context Overview

## Purpose of This Document
This document captures the current product understanding of AetherTable without prescribing an implementation plan. It exists to help future contributors and agents reason about the product correctly before proposing architecture, writing code, or expanding specifications.

Use this document as the grounded project context layer between the original vision in `description.md` and the protocol-specific technical notes in `avalanche/*.md`.

---

## What AetherTable Is
AetherTable is a Clover-connected financial operations product for hospitality businesses. Its goal is to transform normal merchant cash flow, tips, loyalty, and bill payment flows into programmable treasury and yield workflows on Avalanche.

At a product level, AetherTable is not best understood as a generic crypto app. It is better understood as:

1. a merchant finance product,
2. a Clover-integrated commerce workflow system,
3. an event-driven backend that reacts to POS activity,
4. and an Avalanche execution layer that should remain mostly invisible to non-crypto-native users.

The desired experience is SaaS-like on the surface and blockchain-enabled underneath.

---

## Core Product Thesis
Restaurants and hospitality operators experience delays, idle balances, manual payout workflows, fragmented tipping, and clumsy group payments. AetherTable uses Clover events as the source of truth for merchant activity, then uses Avalanche-based financial rails to:

- put merchant float to work,
- route employee tips into yield-bearing balances,
- support collaborative bill settlement,
- create loyalty programs backed by staked capital,
- and eventually enable payroll and credit products.

The key product insight is that payment, payroll, loyalty, and treasury events can all originate in Clover while financial actions can be coordinated off-platform and settled on Avalanche.

---

## Primary Users

### 1. Merchant Owner
The merchant owner wants better yield, liquidity visibility, and simpler financial controls without needing to understand crypto infrastructure.

Typical goals:
- connect Clover once,
- see revenue and yield in one dashboard,
- understand pending settlement and deployed funds,
- monitor tax float, tips, and treasury health,
- optionally access future credit or liquidity features.

### 2. Employee
The employee wants tips or streamed wages to become accessible, visible, and useful immediately.

Typical goals:
- receive tips quickly,
- track balances in a simple interface,
- withdraw or leave balances deployed,
- avoid setting up a complicated self-custody wallet.

### 3. Customer
The customer primarily interacts with the Smart Tab workflow.

Typical goals:
- scan a QR code,
- view the live bill,
- claim items,
- pay with the least-friction method,
- avoid awkward group-bill coordination.

### 4. Platform Operator
The platform operator needs auditability, event visibility, and controls around failures and money movement.

Typical goals:
- monitor webhook health,
- inspect reconciliation and failed jobs,
- manage settlement exceptions,
- understand protocol exposure and liquidity usage,
- preserve a complete audit trail between Clover events and Avalanche transactions.

---

## Core Product Surfaces

### Merchant Dashboard
This is the primary control plane for the business. It should expose balances, settlement state, deployed funds, yield, and operational alerts in familiar SaaS language.

### Employee Balance Experience
This can be a lightweight mobile-friendly web experience rather than a crypto-native wallet interface. The emphasis should be on earnings, growth, and withdrawal clarity.

### Customer Smart Tab Web App
This is a customer-facing web surface launched from a QR code. It should prioritize fast bill understanding and frictionless payment over visible blockchain concepts.

### Backend Orchestration Layer
This is the real system core. Clover events, merchant configuration, protocol execution, reconciliation, and auditability all depend on it.

---

## Source Systems and Roles

### Clover's Role
Clover is the merchant-facing operating system and the primary external system of record for POS events, orders, payments, and related merchant data.

For AetherTable, Clover is the main integration surface inside the Fiserv ecosystem.

Relevant Clover capabilities:
- OAuth 2.0 for merchant authorization,
- REST APIs for merchant, order, payment, and inventory data,
- webhooks for near-real-time event ingestion,
- Ecommerce APIs and hosted payment/tokenization flows for customer-side payments,
- optional REST Pay Display or Android capabilities for deeper in-store experiences.

### Fiserv's Role
Fiserv is part of the ecosystem context, but AetherTable should usually be modeled as a Clover-integrated product rather than a direct processor-level Fiserv integration.

This means most engineering work should target Clover developer surfaces unless a later requirement explicitly demands direct Fiserv capabilities.

### Avalanche's Role
Avalanche is the financial execution layer. It should power yield generation, treasury movement, loyalty assets, and streaming behavior without imposing visible wallet or gas friction on merchants and employees.

Fuji testnet chain ID `43113` is a hard development/testing rule in this repository.

### Infrastructure Role (Turso & Drizzle)
Turso provides the edge-compatible SQLite database for merchant metadata, event logs, and system state. Drizzle ORM is used for type-safe database interactions, ensuring high performance and developer productivity in a serverless environment.

### Authentication & Wallet Role (Reown / Wagmi)
Reown AppKit and Wagmi provide the unified authentication and wallet connection layer. This allows users to sign in via their wallets or social accounts while maintaining a seamless connection to the Avalanche network.

---

## Product Workflows That Matter Most

### Merchant Onboarding Workflow
The merchant should be able to connect Clover, grant permissions, and enter a working dashboard experience without being forced into a visible crypto setup flow.

Important product properties:
- OAuth-based authorization,
- permissioned Clover access,
- clear success/failure states,
- wallet/custody hidden or abstracted where possible.

### Event-Driven Treasury Workflow
The product depends on Clover-generated events becoming reliable triggers for downstream treasury actions.

The conceptual flow is:

`Clover event -> AetherTable backend -> policy/reconciliation layer -> Avalanche action -> dashboard state update`

This event chain is more important than any individual UI surface.

### Tip Vault Workflow
Tip data should become employee balances with minimal delay and minimal cognitive load. The employee experience should feel like a modern financial account, not a DeFi dashboard.

### Smart Tab Workflow
The Smart Tab is customer-facing and UX-sensitive. Customers should not need blockchain knowledge to use it. Card and Apple Pay-style methods should feel first-class; crypto can exist as an optional advanced path.

---

## Platform and UX Conclusions

### Best Overall Product Shape
The product should be built as a cloud/web-first Clover integration, not as a Clover-device-native application by default.

That means the natural product shape is:
- web app for merchants and customers,
- backend services for OAuth, webhook ingestion, and orchestration,
- Avalanche infrastructure hidden behind product actions.

### Wallet UX Principle
Merchants and employees should not be forced to manage seed phrases, browser extensions, or gas balances in the normal flow.

Invisible or embedded wallet infrastructure is a better fit than overt self-custody for the primary product experience.

### Payments UX Principle
For customer payments, the lowest-friction methods should be prioritized. Crypto should be treated as an option, not the default payment path.

---

## Clover and Fiserv Technology Conclusions

### What Is Required for a Clover-Based Product Like This
For the current AetherTable concept, the required Clover-side technologies are primarily:

- Clover OAuth v2,
- Clover REST APIs,
- Clover webhooks,
- public HTTPS endpoints,
- secure token storage,
- and Clover Ecommerce capabilities if customer-side web payments are included.

### What Is Not Inherently Required
Android, Java/Kotlin, and the Clover Android SDK are not inherently required for the current project shape.

Those become relevant only if AetherTable must run directly on Clover hardware or deeply depend on device-native capabilities such as printer, scanner, or device-resident payment UI.

### Product Positioning Rule
Unless explicitly requested otherwise, reason about AetherTable as:

`Clover-integrated web/cloud product inside the Fiserv ecosystem`

and not as:

`native Clover Android application`

---

## Avalanche and Protocol Context

The existing repository maps feature ideas to Avalanche ecosystem components. These mappings are useful for context but should not be mistaken for implementation completeness.

- Optimistic Settlement Bridge -> `avalanche/aave_v3_spec.md`
- Auto-Yielding Tip Pools -> `avalanche/yield_yak_spec.md`
- Smart Tab -> `avalanche/thirdweb_split_spec.md`
- Tax-Float Harvester -> `avalanche/yield_yak_spec.md`
- Yield-Linked Loyalty -> `avalanche/nfts2me_spec.md`
- Inventory-Backed Micro-Credit -> `avalanche/trader_joe_autopools_spec.md`
- Real-Time Payroll Streaming -> `avalanche/superfluid_spec.md`

Important limitation already documented in the repo:
- Yield Yak is not deployed on Fuji testnet, so any Yield Yak-dependent feature should be treated as constrained in the development environment.

---

## Current Repository State

At the time of writing, this repository is specification-heavy and implementation-light.

What exists:
- product vision and user journey documentation,
- Clover/Fiserv contextual guidance,
- Avalanche protocol reference documents.

What does not yet exist in the repository:
- application code,
- frontend routes/components,
- backend API handlers,
- webhook ingestion code,
- data models,
- queueing/orchestration code,
- deployed contracts,
- implementation tests.

Contributors should not assume that an implementation already exists just because a feature is described in the docs.

---

## Non-Negotiable Product Constraints

- Use Avalanche Fuji testnet (`43113`) for development and testing unless a specification explicitly requires a different local testing strategy.
- Never expose private keys or environment secrets.
- Verify Clover webhooks before triggering financial or on-chain actions.
- Treat Clover as the primary integration surface unless a task explicitly requires deeper Fiserv integration.
- Avoid forcing crypto-native UX onto merchants, employees, or customers when a simpler abstraction is possible.

---

## How To Use This Document

Use this document when you need to understand:
- what the product is trying to be,
- who the users are,
- which platforms matter most,
- which technologies are required versus optional,
- and which assumptions should guide design or implementation decisions.

Use `description.md` when you need the original narrative vision and feature concepts.

Use `clover_fiserv_overview.md` when you need Clover/Fiserv integration context.

Use the files under `avalanche/` when you need feature-specific protocol notes.

If this document and a lower-level spec ever diverge, treat the lower-level protocol spec as authoritative for protocol details, but treat this document as authoritative for product framing unless the user explicitly overrides it.
