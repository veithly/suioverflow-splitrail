import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#0c0a1f] text-violet-50">
      <header className="border-b border-violet-400/10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Wordmark className="h-8 text-violet-50" />
            <span className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-cyan-200">
              testnet
            </span>
          </Link>
          <div className="flex items-center gap-5 text-sm text-violet-200/80">
            <Link href="/about" className="hover:text-white">
              How it works
            </Link>
            <Link
              href="/app"
              className="rounded-full bg-cyan-400 px-4 py-1.5 font-semibold text-slate-950 hover:bg-cyan-300"
            >
              Open splits
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
            Payments &amp; Wallets track · Sui Overflow 2026
          </p>
          <h1 className="mt-4 text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            One PTB. Fifty payees. One receipt.
          </h1>
          <p className="mt-6 max-w-prose text-lg text-violet-100/80">
            SplitRail is a Sui-native payroll &amp; split-bill rail. Upload a CSV, preview the
            allocations, sign one PTB — and SUI lands in 50 wallets at the same digest. Friends&apos;
            group dinners, contractor payroll, DAO grants all settle in one transaction.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/app"
              className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              Try a split →
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-violet-400/30 px-6 py-3 text-sm text-violet-100 hover:border-violet-300/60"
            >
              How it works
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 text-sm">
            <Stat label="Payees per PTB" value="≤ 50" />
            <Stat label="Settle time" value="< 2 s" />
            <Stat label="Receipts" value="On-chain" />
          </dl>
        </div>

        <aside className="relative rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-300/5 to-violet-400/5 p-6 shadow-[0_8px_60px_-20px_rgba(34,211,238,0.45)] backdrop-blur">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-300">Live split preview</p>
          <h2 className="mt-2 text-xl font-semibold">Friday payroll · 8 contractors</h2>
          <div className="mt-5 space-y-2 text-xs text-violet-100/80">
            <Row k="Total" v="324.00 SUI" />
            <Row k="Recipients" v="8 wallets" />
            <Row k="Largest" v="84 SUI · 0x6a91…d2" />
            <Row k="Smallest" v="12 SUI · 0xc3df…07" />
            <Row k="Schedule" v="Every Friday 09:00 UTC" />
          </div>
          <div className="mt-5 grid grid-cols-8 gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-12 rounded-md bg-cyan-300/15 ring-1 ring-cyan-300/30"
                style={{ height: `${24 + ((i * 47) % 36)}px` }}
              />
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h3 className="text-2xl font-semibold tracking-tight">Why on Sui.</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card kicker="01" title="One PTB, N outputs" body="Sui PTBs let a single transaction split a coin and transfer to up to 50 addresses atomically. No batch loops, no T+2 settlement." />
          <Card kicker="02" title="On-chain receipts" body="Each split mints a Receipt object that the recipient can audit. No Slack screenshots, no PDF invoices." />
          <Card kicker="03" title="Schedules without bots" body="A Sui Clock-triggered keeper fires recurring splits. The DAO grant runs every Friday without a human signing." />
        </div>
      </section>

      <footer className="border-t border-violet-400/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-violet-200/60">
          <Link href="/" className="flex items-center gap-2">
            <Wordmark className="h-6 text-violet-200/80" />
          </Link>
          <span>Built for Sui Overflow 2026 · Payments &amp; Wallets track</span>
        </div>
      </footer>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">{label}</dt>
      <dd className="mt-1 text-2xl font-bold text-violet-50">{value}</dd>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-cyan-400/10 pb-2 last:border-none">
      <span className="text-cyan-300/80">{k}</span>
      <span className="font-medium text-violet-50">{v}</span>
    </div>
  );
}

function Card({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-violet-400/15 bg-violet-400/[.04] p-5">
      <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300/80">{kicker}</p>
      <h4 className="mt-2 text-lg font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-violet-100/80">{body}</p>
    </div>
  );
}
