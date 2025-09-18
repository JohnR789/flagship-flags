import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { putSnapshot } from "@/lib/cache";
import { PublishBody } from "@/lib/z";

// TODO: add authentication & idempotency for production
export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = PublishBody.safeParse(body);
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });

  const env = await prisma.environment.findUnique({
    where: { id: parsed.data.environmentId },
    include: { project: { include: { flags: true } } }
  });
  if (!env) return Response.json({ error: "env_not_found" }, { status: 404 });

  const flags = Object.fromEntries(
    env.project.flags.map((f) => [
      f.key,
      {
        key: f.key,
        type: f.type,
        enabled: f.enabled,
        variations: f.variations as unknown[],
        defaultVar: f.defaultVar,
        rules: (f.rules as any[]) ?? []
      }
    ])
  );

  const snapshot = {
    version: new Date().toISOString(),
    projectId: env.projectId,
    flags
  };

  await putSnapshot(env.publicKey, snapshot);

  return Response.json({ ok: true, version: snapshot.version, publicKey: env.publicKey });
}
