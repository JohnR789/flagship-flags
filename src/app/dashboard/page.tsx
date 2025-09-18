import { prisma } from "@/lib/db";
import PublishButton from "./PublishButton";

export default async function Dashboard() {
  const project = await prisma.project.findFirst({ include: { flags: true, envs: true } });
  if (!project) {
    return <main className="p-8">No project found. Run <code>npm run seed</code> first.</main>;
  }
  const env = project.envs[0];
  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-semibold">{project.name} — Flags</h1>
      <div className="space-y-2">
        <div className="text-sm text-gray-500">
          Env public key: <code>{env.publicKey}</code>
        </div>
        <PublishButton environmentId={env.id} />
      </div>
      <ul className="space-y-2">
        {project.flags.map((f) => (
          <li key={f.id} className="border p-4 rounded">
            <div className="font-medium">{f.key}</div>
            <div className="text-sm text-gray-600">{f.name}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
