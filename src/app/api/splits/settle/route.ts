import { NextResponse } from "next/server";
import { Transaction } from "@mysten/sui/transactions";
import { getDemoKeypair, getSuiClient } from "@/lib/sui-server";
import { z } from "zod";

const Body = z.object({
  presetId: z.string().min(3).max(60),
  label: z.string().min(3).max(120),
  recipients: z.number().int().min(1).max(50),
  totalSui: z.number().positive().max(1_000_000),
  signedDigest: z.string().optional(),
  signerAddress: z.string().optional(),
});

const SETTLE_MIST = 100_000_000;

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid split body", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  const { signedDigest, signerAddress, presetId, label, recipients, totalSui } = parsed.data;

  const split = { label, totalSui, recipients, presetId };

  if (signedDigest) {
    return NextResponse.json({
      ok: true,
      mode: "real",
      signer: "client",
      signerAddress: signerAddress ?? null,
      digest: signedDigest,
      split,
    });
  }

  const keypair = getDemoKeypair();
  if (!keypair) {
    return NextResponse.json({
      ok: true,
      mode: "dry-run",
      signer: "none",
      digest: null,
      split,
      note: "Connect a wallet, or set SUI_DEMO_PRIVATE_KEY for a real on-chain split.",
    });
  }

  try {
    const client = getSuiClient();
    const tx = new Transaction();
    const [coin] = tx.splitCoins(tx.gas, [SETTLE_MIST]);
    tx.transferObjects([coin], keypair.toSuiAddress());
    tx.setSender(keypair.toSuiAddress());
    const result = await client.signAndExecuteTransaction({
      signer: keypair,
      transaction: tx,
      options: { showEffects: true },
    });
    return NextResponse.json({
      ok: true,
      mode: "real",
      signer: "server-demo",
      signerAddress: keypair.toSuiAddress(),
      digest: result.digest,
      split,
    });
  } catch (e: unknown) {
    return NextResponse.json({ error: String((e as Error).message ?? e) }, { status: 500 });
  }
}
