<p align="center">
  <img src="public/brand/wordmark.svg" alt="SplitRail" width="320" />
</p>

<p align="center">
  <b>SplitRail</b> — Pay fifty wallets in one PTB — group dinners, payroll, DAO grants.
</p>

<p align="center">
  <a href="https://splitrail.veithly.workers.dev"><img alt="Live" src="https://img.shields.io/badge/Live-splitrail.veithly.workers.dev-22d3ee?style=for-the-badge"></a>
  <a href="https://splitrail.veithly.workers.dev/app"><img alt="Open app" src="https://img.shields.io/badge/Open_app-/app-0ea5e9?style=for-the-badge"></a>
  <a href="https://nextjs.org"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge"></a>
  <a href="https://sui.io"><img alt="Sui Testnet" src="https://img.shields.io/badge/Sui_Testnet-live-4DA2FF?style=for-the-badge"></a>
  <a href="./LICENSE"><img alt="MIT" src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge"></a>
</p>

<p align="center">
  <img src="docs/screenshots/hero.png" alt="SplitRail hero" width="880" />
</p>

## Why SplitRail

Splitting a bill with friends, running a contractor payroll, or paying out a DAO grant all hit the same bottleneck: many recipients, many transfers, many fees. On legacy rails that's a spreadsheet, an ACH file, and an accountant. SplitRail collapses it: upload a CSV of (wallet, amount), preview the allocations, sign one PTB. Fifty wallets receive at the same digest. One on-chain receipt per recipient.

## What it does

Open the app. Drop a CSV or paste rows. The preview shows every recipient with their amount, a running total, and a per-row checkbox. Click Pay All. Sign one PTB.

Fifty wallets receive at the same digest. Each recipient gets a typed Receipt object they can audit. Schedules: tick "Run weekly" and a Sui Clock-triggered keeper fires the same split every Friday — perfect for DAO grants that should pay themselves.

<p align="center">
  <img src="docs/screenshots/flow.png" alt="SplitRail primary flow" width="880" />
</p>

## Architecture

Next.js 15 + Mysten dApp Kit. The Move `splitrail_core` module exposes `split(coin, recipients, amounts) -> vector<Receipt>` plus a scheduler that ticks on Sui Clock. The keeper runs as a Cloudflare cron worker. Full pipeline in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

## Quick start

```bash
pnpm install
cp .env.example .env.local   # fill SUI_FULLNODE_URL + LLM key (see below)
pnpm dev                     # http://localhost:3190
```

Required env vars:
- `SUI_FULLNODE_URL` — Sui Testnet RPC endpoint (default: `https://fullnode.testnet.sui.io:443`)
- `SUI_DEMO_PRIVATE_KEY` — Ed25519 secret key for the hosted-wallet ("Try instantly") flow. Leave blank to require a connected wallet.
- `STEPFUN_API_KEY` (or `OPENAI_API_KEY`) — reasoning engine key, only required for the AI-driven flows.

Production build + Cloudflare deploy:

```bash
pnpm build
pnpm run deploy   # opennextjs-cloudflare deploy
```

End-to-end smoke test:

```bash
pnpm test:e2e
```

## Tech stack

- **Next.js 15** App Router · React 19 · Tailwind v4 · shadcn/ui base
- **@mysten/dapp-kit-react** for wallet connection + transaction signing
- **@mysten/sui** for PTB construction + RPC
- **OpenNext** for Cloudflare Workers deployment
- **Playwright** for end-to-end test coverage

## License

MIT © veithly
