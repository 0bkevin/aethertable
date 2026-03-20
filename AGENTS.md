# AetherTable Agent Knowledge Base

## Project Overview
AetherTable bridges traditional commerce with decentralized finance. It connects Clover POS systems to Avalanche DeFi protocols. This allows merchants to earn yield on their daily revenue automatically.

## Project Context Documents
Use these documents in this order when understanding the product before making technical decisions:
- Product framing and current understanding: Read `project_context.md`.
- Original narrative vision and feature concepts: Read `description.md`.
- Clover/Fiserv integration background: Read `clover_fiserv_overview.md`.

### How to use them
- Read `project_context.md` first when planning features, choosing technologies, or deciding whether a Clover-native versus cloud/web approach makes sense.
- Use `description.md` for product vision, user journeys, and feature intent.
- Use `clover_fiserv_overview.md` for Clover platform capabilities, limits, and integration surfaces.
- Treat `project_context.md` as the main product interpretation layer unless the user explicitly overrides it.
- Treat protocol-specific files under `avalanche/` as authoritative for protocol details and testnet constraints.

## Agent Skills
Treat the skill documents below as the authoritative source for framework- and UI-specific implementation guidance. Do not duplicate their detailed rules in repository docs; use AGENTS.md to route work to the right skill and keep project docs focused on product/domain context.

### Local project skills under `.agents/skills/`

#### Next.js architecture skill
- File: `.agents/skills/nextjs/SKILL.md`
- Use for: Next.js App Router architecture, routing, layouts, server vs client component boundaries, Server Actions, route handlers, caching, rendering strategy, proxy/middleware migration, deployment behavior, and framework-level debugging.
- Use when: working in `app/**`, `src/app/**`, `next.config.*`, route handlers, or when the task mentions Next.js, App Router, server components, server actions, proxy/middleware, or rendering behavior.
- How to use: read this skill before making framework-level decisions; treat it as the source of truth for Next.js patterns and migrations.
- Do not use it for: non-Next.js tasks, backend business logic that is framework-agnostic, or purely visual design direction.
- Do not do: do not invent Pages Router patterns in App Router work, do not bypass the skill for framework migrations, and do not restate its low-level framework rules elsewhere in repo docs.

#### Next.js best-practices skill
- File: `.agents/skills/next-best-practices/SKILL.md`
- Use for: file conventions, RSC boundaries, async request APIs, metadata, route handlers, error handling, image/font optimization, bundling, hydration issues, suspense boundaries, self-hosting notes, and debug workflows.
- Use when: writing or reviewing Next.js code after the high-level framework direction is known.
- How to use: pair it with the `nextjs` skill for implementation and review work; use it to validate concrete code patterns rather than product decisions.
- Do not use it for: product scoping, Avalanche/Clover architecture, or general UI aesthetics.
- Do not do: do not copy its detailed rules into AGENTS.md or other project docs; keep the skill as the canonical source.

#### shadcn skill
- File: `.agents/skills/shadcn/SKILL.md`
- Use for: shadcn/ui components, `components.json`, component selection, component installation/update flows, registry search, presets, theming, and composition rules.
- Use when: adding or editing shadcn/ui components, running `shadcn` CLI flows, or working in a project that uses shadcn component conventions.
- How to use:
  - use existing components before creating custom UI,
  - run the CLI with the project's package runner,
  - run docs lookup before guessing component APIs,
  - ask the user which registry to use if not specified,
  - preview diffs before overwriting or updating components.
- Do not use it for: non-UI backend work, Clover/Avalanche business logic, or generic design direction without component work.
- Do not do:
  - do not guess registries,
  - do not manually fetch preset codes or raw upstream files,
  - do not overwrite existing components without explicit approval,
  - do not reinvent built-in shadcn patterns when the skill already covers them.

#### AppKit integration skill
- File: `.agents/skills/appkit/SKILL.md`
- Use for: integrating Reown AppKit for wallet connection, network switching (EVM/Solana/Bitcoin), SIWX authentication, and adapter selection (Wagmi/Ethers).
- Use when: adding wallet connection, multi-chain support, or troubleshooting AppKit modal/initialization issues in web applications.
- How to use: call `createAppKit` at module level (not inside components), keep package versions aligned, and follow framework-specific provider wrapping.
- Do not use it for: native mobile apps (use mobile SDKs), WalletKit for wallet developers, or WalletConnect Pay.
- Do not do: do not mix Wagmi and Ethers adapters, do not hardcode production project IDs, and do not ignore SSR requirements in Next.js.

#### Solidity coding skill
- File: `.agents/skills/solidity-coding/SKILL.md`
- Use for: writing, editing, or reviewing Solidity smart contracts, OpenZeppelin library selection, project structure, naming conventions, and event design.
- Use when: working with `.sol` files, designing contract interfaces, or setting up Foundry/Hardhat project layouts.
- How to use: [AUTO-INVOKE] before any Solidity work; prioritize OpenZeppelin libraries, use custom errors, and follow the mandated NatSpec documentation.
- Do not use it for: frontend web3 integration, backend orchestration logic, or non-Solidity smart contracts.
- Do not do: do not write custom transfer wrappers (use SafeERC20), do not use SafeMath on >=0.8.0, and do not use `tx.origin` for authorization.

#### frontend-design skill
- File: `.agents/skills/frontend-design/SKILL.md`
- Use for: design-heavy pages, dashboards, components, landing pages, and UI polish where visual quality is part of the request.
- Use when: the user wants styling, beautification, a new visual direction, or a polished/distinctive frontend experience.
- How to use: choose a deliberate aesthetic direction before coding, then implement production-grade UI that avoids generic AI-looking design.
- Do not use it for: backend tasks, protocol integrations, infrastructure work, or purely functional frontend changes where no design change is requested.
- Do not do: do not default to generic fonts, cliché gradients, or cookie-cutter SaaS visuals when this skill is relevant.

### Global skill

#### find-skills skill
- File: `/Users/0bkevin/.agents/skills/find-skills/SKILL.md`
- Use for: discovering and installing additional skills when the user asks for a skill, asks whether a skill exists, or wants to extend the agent's capabilities.
- Use when: the user explicitly wants help finding specialized skills, workflows, or tooling that may exist in the ecosystem.
- How to use: search with `npx skills find [query]`, present the result clearly, and install only if the user approves.
- Do not use it for: tasks already covered by the repo's local skills or by existing agent capabilities.
- Do not do: do not assume a skill exists without searching, and do not install new skills without user confirmation.

### Skill usage order for this repository
- For Next.js application work, use `nextjs` first and `next-best-practices` second.
- For shadcn/ui component work, use `shadcn`; add `frontend-design` when the request is also design-sensitive.
- For design-oriented frontend work without component-library concerns, use `frontend-design`.
- For Web3 wallet integration, use `appkit`.
- For any Solidity contract work, use `solidity-coding`.
- For requests about extending capabilities or finding new skills, use `find-skills`.
- Do not load these skills unnecessarily for non-frontend, non-framework, or non-skill-discovery tasks.

## Core Technologies
- Backend: Next.js (Server Actions & Route Handlers)
- Frontend: React, Next.js, Tailwind CSS, and shadcn/ui
- Database: Turso (LibSQL)
- ORM: Drizzle ORM
- Web3 & Auth: Reown AppKit (formerly WalletConnect), Wagmi, and Viem

## Integration and Protocol Details
Refer to `project_context.md` for high-level integration surfaces and `avalanche/*.md` for specific protocol details.

## Agent Directives and Rules
Follow the rules in `project_context.md` strictly. Key reminders:
- Always use Testnet funds (Fuji: 43113).
- Never expose private keys or environment secrets.
- Verify Clover Webhooks before executing any on-chain transactions.
- Document every new feature in the relevant specification file.
