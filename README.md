# SplitRail (Payments & Wallets entry)

### Split one Sui rail into every payout.

> This SuiOverflow entry **reuses the existing `overflow-splitrail/` project** at the repo root.
> The Payments & Wallets submission targets that project's existing code, deck, and demo.

[![Built for](https://img.shields.io/badge/Hackathon-Sui_Overflow_2026-0891b2?style=for-the-badge)](https://overflow.sui.io/)
[![Track](https://img.shields.io/badge/Track-Payments_%26_Wallets-f59e0b?style=for-the-badge)](#)

**Project location:** [`../../overflow-splitrail/`](../../overflow-splitrail/)

---

## What SplitRail is

SplitRail turns a payout list (CSV or pasted recipients) into a single Sui programmable transaction block, dry-runs it against testnet, then executes it with one digest the recipient can verify.

- One source coin → many recipients.
- One PTB. One digest receipt.
- No wallet install needed for the reviewer flow (env-baked Testnet signer).
- Wallet users can still connect with Mysten dApp Kit.

## Why Payments & Wallets

Originally SplitRail was scoped as a DeFi & Payments entry. We are moving it to **Payments & Wallets** because the project's core value is *wallet infrastructure for bulk disbursement*:

- Payroll runs (paying contractors in one PTB).
- Airdrop distribution (50 recipients in one digest).
- Marketplace payouts (sellers paid the moment the buyer's coin lands).
- Bulk gas refills for an org's wallet fleet.

These are wallet-and-payment-rail flows, not asset-creation flows; Payments & Wallets is the better-aligned track.

## Verified proof (from the project's README)

| Action | Evidence |
| --- | --- |
| Seeded demo payer | Transfer digest `EjNL3CRi5LwJNmBm9Li4fELUGE9AEngP2FFUdVZc3g6s` |
| SplitRail execute | Digest `4SNQoQdR8QHiqidnXoBatH5Dd9sPdK4ZLHqJSXkczsMc` |
| Recipients paid | Three `0.001 SUI` balance changes from the demo payer |

## Where everything lives

```
overflow-splitrail/
├── src/                    # Next.js app
├── pitch/                  # deck + demo + screenshots
│   ├── deck.pdf
│   ├── recording/
│   │   ├── demo.mp4
│   │   └── trailer.gif
│   └── screenshots/
├── docs/
│   ├── ARCHITECTURE.md
│   └── DEPLOYMENT.md
├── stack.lock.json
└── SUBMISSION.md           # original DeFi & Payments draft
```

For the Payments & Wallets entry, see [`SUBMISSION.md`](./SUBMISSION.md) in this folder — it's the same product, re-positioned for the wallet track.
