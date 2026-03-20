# AetherTable Implementation Plan

## Purpose of This Document
This document turns the current AetherTable product understanding into an implementation roadmap. It is intended to guide future contributors through the order of work, major milestones, dependencies, and delivery logic required to build the project from its current specification-only state.

This plan should be read after `project_context.md`. The context document explains what the product is and how it should be framed. This document explains how to build it in a staged and pragmatic way.

---

## Planning Principles

### 1. Build the product as a Clover-connected web/cloud system first
The default implementation path should be:
- cloud/web-first,
- webhook-driven,
- merchant-facing SaaS UX,
- Avalanche hidden behind product actions.

Do not assume a Clover-native Android app is required unless the user explicitly asks for a device-native experience.

### 2. Prioritize operational reliability before advanced DeFi behavior
The system will move money based on Clover events. That means webhook integrity, auditability, idempotency, reconciliation, and observability must be built before high-risk automation.

### 3. Start with the lowest-risk valuable product slice
The safest initial value is not the most ambitious part of the vision. Build a trustworthy merchant treasury and event pipeline first, then expand into more novel features.

### 4. Treat protocol mappings as future implementation targets, not proof of readiness
The specs in `avalanche/` provide direction, but some features have environment or product constraints. For example, Yield Yak is not deployed on Fuji, so Yield Yak-dependent work should not anchor the first release.

---

## Recommended Delivery Order

### Phase 0 — Product Scope Lock
Before writing production code, lock down the first release scope.

#### Goals
- choose the first shippable product slice,
- define the core merchant promise,
- confirm which features are MVP versus later phases,
- clarify which money movement behaviors are real versus simulated.

#### Recommended MVP
The best first release is:
- merchant onboarding with Clover,
- webhook ingestion and reconciliation,
- merchant dashboard,
- embedded treasury wallet provisioning,
- basic yield deployment on Avalanche via Aave V3,
- employee tip vault foundations.

#### Defer for later
- Smart Tab full multi-payer orchestration,
- optimistic settlement bridge with fronted liquidity,
- inventory-backed credit,
- payroll streaming,
- tax-float automation,
- Yield Yak-dependent production flows.

#### Exit Criteria
- one clear MVP statement exists,
- product scope is divided into MVP / post-MVP / experimental,
- all stakeholders agree that the first release optimizes reliability over novelty.

---

### Phase 1 — Repository and Platform Foundation
The repository currently contains documentation only. The first engineering task is establishing a maintainable project structure.

#### Recommended Structure
- `apps/web` — Next.js application (merchant, employee, admin, and customer-facing web surfaces)
- `apps/api` — Lean API for Clover-facing callbacks and webhooks
- `packages/db` — Drizzle schema, Turso (LibSQL) client, and migrations
- `packages/shared` — shared types, Zod validation schemas, constants
- `packages/clover` — Clover client wrappers, event models, permissions helpers
- `packages/chain` — Wagmi configuration, Viem clients, protocol adapters
- `packages/contracts` — Solidity smart contracts and Foundry tests

#### Foundation Tasks
- initialize TypeScript across the workspace,
- establish environment variable conventions,
- set up Turso database and Drizzle ORM,
- integrate Reown AppKit and Wagmi for authentication and wallet connection,
- add Tailwind CSS and shadcn/ui component library,
- configure a shared logging approach,
- establish config for sandbox/testnet usage,
- create initial CI checks.

#### Exit Criteria
- repository has a stable monorepo structure,
- local development starts cleanly,
- CI can run type checks and tests,
- shared packages exist for Clover and Avalanche concerns.

---

### Phase 2 — Data Model and Audit Backbone
Before integrating money movement, create the system of record.

#### Core Data Domains
- merchants
- merchant Clover connections
- OAuth tokens and refresh metadata
- employees
- wallets
- Clover events
- orders
- payments
- yield positions
- tip allocations
- protocol transactions
- reconciliation records
- admin actions

#### Requirements
- every Clover event must be stored,
- every on-chain transaction must be linked to its triggering business event,
- event processing must support idempotency,
- state transitions must be inspectable later.

#### Exit Criteria
- the database schema supports full auditability,
- duplicate event processing can be prevented,
- internal state can explain why any treasury or payout action happened.

---

### Phase 3 — User Authentication and Clover Onboarding
This phase establishes how users access the platform and how merchants connect their Clover accounts.

#### Scope
- **User Authentication**: implement sign-in via Reown AppKit and Wagmi (Wallet/Social login),
- **Merchant OAuth**: Clover OAuth v2 authorization flow for merchant data access,
- token storage in Turso via Drizzle,
- permission validation,
- onboarding success/failure states,
- installation health feedback.

#### Product Requirements
- the merchant should experience a modern auth flow (wallet/email) followed by a business tool connection (Clover),
- the system should immediately reflect whether both user auth and Clover access are working.

#### Deliverables
- Reown AppKit configuration,
- Clover OAuth start and callback routes,
- merchant connection status page,
- token refresh job or service,
- onboarding audit events,
- dashboard state showing connection health.

#### Exit Criteria
- a sandbox merchant can connect successfully,
- tokens refresh correctly,
- the product can fetch basic merchant/order/payment data,
- onboarding failures are understandable and recoverable.

---

### Phase 4 — Webhook Ingestion and Event Processing Pipeline
This is the operational heart of the system.

#### Scope
- Clover webhook endpoint,
- signature/verification handling,
- raw payload persistence,
- idempotency protections,
- queue-based async processing,
- replay and dead-letter support.

#### Initial Event Coverage
- `payment.created`
- `order.updated`

Later add:
- refunds or reversals,
- tip adjustments,
- payroll-related events if supported in the chosen workflow,
- inventory-linked events if they become relevant.

#### Required Platform Behavior
- acknowledge webhooks quickly,
- never execute chain transactions inline inside the webhook request,
- preserve exact event payloads for replay,
- expose processing status for operations.

#### Exit Criteria
- the system can ingest Clover events reliably,
- duplicate deliveries do not double-process,
- failed jobs can be retried or replayed,
- operators can see event status end-to-end.

---

### Phase 5 — Wallet and Custody Foundation
The product needs usable wallet infrastructure without crypto-native friction, powered by Reown and Wagmi.

#### Recommended Approach
- embedded or abstracted wallets for merchants and employees via Reown AppKit,
- gas abstraction and sponsorship via Paymaster if available, or platform-managed relayers,
- policy-controlled treasury/admin wallets for platform operations.

#### Scope
- Reown AppKit integration for wallet provisioning,
- wallet-to-user mapping in Turso database,
- chain/network configuration for Avalanche Fuji,
- role separation between user wallets and platform-controlled wallets.

#### UX Rules
- no seed phrase requirement for normal onboarding,
- no requirement for merchants or employees to hold AVAX for gas,
- no visible blockchain setup step unless explicitly needed.

#### Exit Criteria
- a merchant and an employee can each be provisioned a usable wallet identity,
- wallets are mapped and recoverable within the product model,
- platform-controlled funds are segregated from end-user wallets.

---

### Phase 6 — Merchant Treasury MVP on Avalanche
This is the first meaningful financial feature.

#### Recommended First Implementation
Do not start with fronting liquidity immediately after authorization. Start with a lower-risk treasury workflow:

1. ingest Clover transaction data,
2. track pending and settled state,
3. reconcile merchant inflows,
4. execute controlled deposits to Aave V3 on Avalanche,
5. show resulting balances and yield in the dashboard.

#### Why This Order
This delivers real product value while avoiding the full risk surface of the optimistic settlement bridge too early.

#### Scope
- merchant treasury position modeling,
- Aave V3 integration on Fuji,
- transaction simulation before broadcast,
- protocol transaction recording,
- dashboard balances and position summaries.

#### Exit Criteria
- a test merchant’s treasury workflow can be exercised in sandbox/testnet,
- deposits and tracked balances are visible in the dashboard,
- protocol transaction failures are captured and recoverable.

---

### Phase 7 — Employee Tip Vaults
Once the treasury pipeline is stable, add employee-facing value.

#### Scope
- employee identity mapping,
- tip event parsing,
- employee tip allocation logic,
- employee balance UI,
- optional deposit of employee balances into a supported low-risk strategy.

#### Product Goal
Employees should experience this as a simple financial balance, not a crypto product.

#### Important Constraint
Because Yield Yak is not on Fuji, tip vault MVP behavior should avoid depending on Yield Yak for core testnet validation.

#### Exit Criteria
- tip events can be turned into employee balances,
- employees can view history and balances,
- withdrawal and hold states are clearly modeled,
- adjustments to tip data can be reconciled safely.

---

### Phase 8 — Merchant Dashboard and Operational Interfaces
By this phase, the product needs strong interfaces for visibility and trust.

#### Merchant Dashboard Scope
- onboarding status,
- Clover connection health,
- daily volume,
- pending settlement,
- deployed balance,
- yield earned,
- tip obligations,
- alerts and exceptions.

#### Admin/Operations Scope
- webhook health view,
- failed job queue visibility,
- protocol transaction status,
- reconciliation dashboard,
- manual review or override tooling where appropriate.

#### Exit Criteria
- merchants can understand system state without support intervention,
- operators can investigate failures without querying raw infrastructure.

---

### Phase 9 — Smart Tab as a Separate Product Surface
The Smart Tab is valuable, but it should be treated as its own delivery stream once the merchant event system is proven.

#### Scope
- QR session generation,
- live Clover order sync,
- item claiming model,
- split calculation,
- payment-method selection,
- partial-payment state management,
- order completion and reconciliation.

#### UX Guidance
- prioritize Apple Pay/card-like flows first,
- keep crypto optional,
- avoid exposing blockchain steps during normal customer checkout.

#### Important Implementation Note
Do not assume that a static split contract solves dynamic group-bill behavior. The Smart Tab likely needs off-chain coordination and final settlement logic, not only static on-chain share definitions.

#### Exit Criteria
- a group can open a QR-driven tab,
- claim items,
- pay in multiple chunks,
- and resolve the order cleanly back to Clover.

---

### Phase 10 — Advanced Financial Features
These should only begin after stable merchant operations, reconciliation, and treasury behavior exist.

#### 10A. Optimistic Settlement Bridge
Build only after the base treasury pipeline is trusted.

Must include:
- reversal handling,
- liquidity controls,
- chargeback response,
- failure-mode planning,
- reconciliation with fiat settlement.

#### 10B. Tax-Float Harvester
Requires strong tax amount extraction, timing controls, and remittance workflow modeling.

#### 10C. Yield-Linked Loyalty
Requires a durable customer identity and rewards model before token mechanics become useful.

#### 10D. Inventory-Backed Micro-Credit
Requires significant historical merchant data, risk modeling, and clear underwriting rules.

#### 10E. Real-Time Payroll Streaming
Requires payroll/shift data fidelity, compliance review, and careful controls on available balances.

#### Exit Criteria
- advanced features launch only after the operational platform is proven,
- each feature has its own spec refinement before coding begins.

---

## Cross-Cutting Engineering Requirements

### Observability
Add these early, not at the end:
- structured logs,
- request and job tracing,
- error monitoring,
- on-chain transaction monitoring,
- replay/debug tooling.

### Security
- verify Clover webhooks,
- store tokens and secrets securely,
- separate operational and user-controlled wallets,
- simulate chain actions before submission where possible,
- enforce least-privilege permissions.

### Idempotency and Reconciliation
This is mandatory for any workflow triggered by webhooks or involving money movement.

### Test Strategy
- local development with mocks and fixtures,
- Clover sandbox testing,
- Avalanche Fuji testnet validation,
- mainnet fork testing where protocol support requires it.

### Documentation
As features are implemented, update the relevant protocol or feature specs so the repository remains authoritative.

---

## Recommended Milestones

### Milestone 1 — Working Integration Skeleton
- monorepo exists,
- auth works,
- Clover sandbox connects,
- webhook events can be received and stored.

### Milestone 2 — Auditable Event Pipeline
- queued processing works,
- idempotency works,
- operators can inspect event and job states.

### Milestone 3 — Merchant Treasury MVP
- merchant dashboard exists,
- a basic Avalanche treasury flow works on Fuji,
- balances and transaction history are visible.

### Milestone 4 — Employee Tip Experience
- employee balances exist,
- tip allocations are traceable,
- users can understand and act on their funds.

### Milestone 5 — Customer Payment Expansion
- Smart Tab or customer payment flows become viable,
- customer-side experience remains web-first and low-friction.

### Milestone 6 — Advanced Financial Automation
- optimistic bridge, payroll, loyalty, tax, and credit features can be added incrementally from a stable base.

---

## Delivery Risks and How To Handle Them

### Risk: Building the most novel feature first
Mitigation: ship the event and treasury backbone first.

### Risk: Forcing crypto-native UX on normal users
Mitigation: use embedded/abstracted wallet flows and web-native payment experiences.

### Risk: Treating Clover events as perfectly ordered and unique
Mitigation: design for retries, duplicates, and reconciliation from the beginning.

### Risk: Over-committing to unsupported protocol environments
Mitigation: respect Fuji constraints and isolate fork-dependent work.

### Risk: Mixing product ambition with unproven operational flows
Mitigation: release in layers and keep experimental financial logic behind stable operational primitives.

---

## How To Use This Plan

Use this document when you need to decide:
- what to build first,
- what order features should ship in,
- which technical foundations are prerequisites for later features,
- and where high-risk concepts should be deferred.

Read this document together with:
- `project_context.md` for product framing,
- `description.md` for original feature vision,
- `clover_fiserv_overview.md` for Clover integration capabilities,
- and the protocol specs under `avalanche/` for feature-specific blockchain notes.

If this plan conflicts with a direct user instruction, follow the user. If it conflicts with a lower-level protocol detail, refine the phase plan rather than ignoring the protocol constraint.
