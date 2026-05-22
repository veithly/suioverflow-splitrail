import { NextResponse } from "next/server";
import { Transaction } from "@mysten/sui/transactions";
import {
  CLOCK_OBJECT_ID,
  firstCreatedObjectId,
  getDemoKeypair,
  getMovePackageId,
  getSuiClient,
  stringToBytes,
} from "@/lib/sui-server";
import { z } from "zod";

const Body = z.object({
  presetId: z.string().min(3).max(60),
  label: z.string().min(3).max(120),
  recipients: z.number().int().min(1).max(50),
  totalSui: z.number().positive().max(1_000_000),
  signedDigest: z.string().optional(),
  signerAddress: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid split body", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  const { signedDigest, signerAddress, presetId, label, recipients, totalSui } = parsed.data;
  const packageId = getMovePackageId();
  const split = { label, totalSui, recipients, presetId };

  if (!packageId) {
    return NextResponse.json({ error: "NEXT_PUBLIC_MOVE_PACKAGE_ID is not configured" }, { status: 503 });
  }

  if (signedDigest) {
    return NextResponse.json({
      ok: true,
      mode: "real",
      chainMode: "move-call",
      signer: "client",
      signerAddress: signerAddress ?? null,
      packageId,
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
      packageId,
      digest: null,
      split,
      note: "Connect a wallet, or set SUI_DEMO_PRIVATE_KEY for a real on-chain split.",
    });
  }

  try {
    const client = getSuiClient();
    const tx = new Transaction();
    tx.moveCall({
      target: `${packageId}::rail::settle`,
      arguments: [
        tx.pure.vector("u8", stringToBytes(label)),
        tx.pure.u64(recipients),
        tx.pure.u64(Math.round(totalSui * 1_000_000_000)),
        tx.object(CLOCK_OBJECT_ID),
      ],
    });
    tx.setSender(keypair.toSuiAddress());
    const result = await client.signAndExecuteTransaction({
      signer: keypair,
      transaction: tx,
      options: { showEffects: true, showObjectChanges: true, showEvents: true },
    });
    return NextResponse.json({
      ok: true,
      mode: "real",
      chainMode: "move-call",
      signer: "server-demo",
      signerAddress: keypair.toSuiAddress(),
      packageId,
      objectId: firstCreatedObjectId(result, "::rail::RailReceipt"),
      digest: result.digest,
      split,
    });
  } catch (e: unknown) {
    return NextResponse.json({ error: String((e as Error).message ?? e) }, { status: 500 });
  }
}
