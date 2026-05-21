import Link from "next/link";
import { Wordmark } from "@/components/brand/logo";

export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <main className="min-h-dvh bg-[#0c0a1f] text-violet-50">
      <header className="border-b border-violet-400/10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Wordmark className="h-8 text-violet-50" />
          </Link>
          <Link href="/app" className="text-sm text-violet-200/80 hover:text-white">
            Open splits →
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-300/80">Architecture &amp; rationale</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">SplitRail in 60 seconds.</h1>
        <p className="mt-3 max-w-2xl text-base text-violet-100/80">
          One Sui Programmable Transaction Block fans a coin out to up to 50 recipients in one
          digest. Each fan-out branch can mint a Receipt object the payee owns. A Sui Clock-aware
          keeper fires recurring splits — payroll, grants, subscriptions — without a human signing.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Move package</h2>
        <pre className="mt-3 overflow-x-auto rounded-2xl border border-violet-400/15 bg-black/40 p-5 text-xs leading-relaxed text-violet-50">
{`module splitrail::split {
    struct Receipt has key, store {
        id: UID,
        payer: address,
        recipient: address,
        amount: u64,
        memo: vector<u8>,
        ts: u64,
    }

    public entry fun pay_one<CoinType>(c: Coin<CoinType>, recipient: address, memo: vector<u8>, ctx: &mut TxContext) { /* ... */ }
}`}
        </pre>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">PTB shape</h2>
        <pre className="mt-3 overflow-x-auto rounded-2xl border border-violet-400/15 bg-black/40 p-5 text-xs leading-relaxed text-violet-50">
{`// One PTB, N outputs
const tx = new Transaction();
const splits = tx.splitCoins(tx.gas, recipients.map(r => r.amount));
recipients.forEach((r, i) => tx.transferObjects([splits[i]], r.address));
await client.signAndExecuteTransaction({ signer, transaction: tx });`}
        </pre>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Why on Sui</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-violet-100/80">
          <li>PTBs are the canonical N-output transaction primitive — no batch loop, no T+2 finality.</li>
          <li>Receipt objects survive — they&apos;re queryable, transferable, auditable. No corporate database row.</li>
          <li>Sub-2-second finality keeps the &quot;everyone gets paid at the same digest&quot; promise honest.</li>
          <li>Switchable signer: connect your own wallet via Mysten dApp Kit, or use the hosted trial wallet for review.</li>
        </ul>
      </section>

      <footer className="border-t border-violet-400/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-violet-200/60">
          <span>Built for Sui Overflow 2026 · Payments &amp; Wallets track</span>
          <Link href="/app" className="text-violet-100 hover:text-white">
            Try the demo →
          </Link>
        </div>
      </footer>
    </main>
  );
}
