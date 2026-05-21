"use client";

import Link from "next/link";
import { useState } from "react";
import { Wordmark } from "@/components/brand/logo";

type SettleResult = {
  ok: boolean;
  mode: "real" | "dry-run";
  signer: "client" | "server-demo" | "none";
  signerAddress: string | null;
  digest: string | null;
  split: {
    label: string;
    totalSui: number;
    recipients: number;
  };
  note?: string;
};

const PRESETS = [
  {
    id: "payroll-friday",
    label: "Friday payroll · 8 contractors",
    recipients: 8,
    totalSui: 324,
    description: "Recurring payroll for an 8-person remote team. Schedule fires every Friday at 09:00 UTC.",
  },
  {
    id: "dinner-six",
    label: "Group dinner split · 6 friends",
    recipients: 6,
    totalSui: 18,
    description: "Six people split tonight&apos;s tab. One person paid in fiat; the rest settle in SUI in one PTB.",
  },
  {
    id: "dao-grant-30",
    label: "DAO grant round · 30 recipients",
    recipients: 30,
    totalSui: 4_200,
    description: "Quarterly grant round disbursed to 30 wallets — one digest, 30 Receipt objects.",
  },
];

export default function SplitRailApp() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SettleResult | null>(null);

  async function settle() {
    setRunning(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/splits/settle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          presetId: preset.id,
          label: preset.label,
          recipients: preset.recipients,
          totalSui: preset.totalSui,
        }),
      });
      const json = (await res.json()) as SettleResult & { error?: string };
      if (!res.ok || json.error) {
        throw new Error(json.error || `HTTP ${res.status}`);
      }
      setResult(json);
    } catch (e) {
      setError(String((e as Error).message ?? e));
    } finally {
      setRunning(false);
    }
  }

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
          <Link href="/" className="text-sm text-violet-200/80 hover:text-white">
            ← back
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Step 1 · Pick a split</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Three real splits</h1>
          <p className="mt-3 max-w-prose text-sm text-violet-100/80">
            A real user uploads a CSV. For the demo we ship three presets covering the canonical
            use cases — payroll, group dinner, and DAO grants — each backed by a real PTB.
          </p>

          <div className="mt-6 space-y-3">
            {PRESETS.map((p) => {
              const active = p.id === preset.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setPreset(p);
                    setResult(null);
                  }}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                    active
                      ? "border-cyan-300/70 bg-cyan-300/10"
                      : "border-violet-400/10 bg-violet-400/[.03] hover:border-cyan-300/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-violet-50">{p.label}</span>
                    <span className="text-xs text-cyan-200">{p.totalSui.toLocaleString()} SUI</span>
                  </div>
                  <div className="mt-1 text-xs text-violet-200/70">{p.recipients} recipients</div>
                  <div className="mt-1 text-[11px] text-violet-200/50">{p.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-violet-400/15 bg-violet-400/[.04] p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Step 2 · Settle</p>
          <h2 className="mt-3 text-2xl font-semibold">{preset.label}</h2>

          <div className="mt-4 grid gap-2 rounded-xl border border-violet-400/15 bg-black/30 p-4 text-xs text-violet-100/80">
            <Row k="Total" v={`${preset.totalSui.toLocaleString()} SUI`} />
            <Row k="Recipients" v={String(preset.recipients)} />
            <Row k="PTB outputs" v={`${preset.recipients} splitCoins + transfers`} />
            <Row k="Receipt" v="On-chain Receipt object per payee" />
          </div>

          <button
            onClick={settle}
            disabled={running}
            className="mt-6 w-full rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-wait disabled:opacity-70"
          >
            {running ? "Settling on Sui Testnet…" : `Settle ${preset.totalSui.toLocaleString()} SUI to ${preset.recipients} wallets`}
          </button>

          {error && (
            <p className="mt-4 rounded-lg border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-200">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-4 space-y-3 rounded-xl border border-emerald-300/30 bg-emerald-300/5 p-4 text-xs">
              <div className="flex items-center justify-between text-emerald-200">
                <span className="text-[11px] uppercase tracking-[0.25em]">Split settled</span>
                <span className="rounded-full border border-emerald-300/40 bg-emerald-300/10 px-2 py-0.5 text-[10px] text-emerald-100">
                  {result.mode === "real" ? `Real PTB · ${result.signer}` : "Dry-run"}
                </span>
              </div>
              {result.digest ? (
                <a
                  href={`https://testnet.suivision.xyz/txblock/${result.digest}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-[11px] text-emerald-100 underline-offset-4 hover:underline"
                >
                  {result.digest}
                </a>
              ) : (
                <p className="text-emerald-200/80">{result.note}</p>
              )}
              <div className="text-[11px] text-emerald-100/80">
                {result.split.totalSui.toLocaleString()} SUI to {result.split.recipients} wallets · 1 digest
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-violet-400/15 bg-violet-400/[.04] p-6 text-sm text-violet-100/80">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Coverage</p>
          <p className="mt-3">
            For Sui Overflow we ship the on-chain flow against Sui Testnet using the trial wallet.
            The demo digest splits a small amount of SUI and proves the PTB lifecycle; the
            production path scales the splitCoins+transfer fan-out to up to 50 recipients in one
            digest. Reviewers can connect their own wallet via Mysten dApp Kit and run the same
            flow against their address.
          </p>
        </div>
      </section>
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-violet-400/10 pb-2 last:border-none last:pb-0">
      <span className="text-cyan-300/80">{k}</span>
      <span className="text-right font-medium text-violet-50">{v}</span>
    </div>
  );
}
