import { PrismaClient } from "@prisma/client";
import crypto from "node:crypto";

const prisma = new PrismaClient();

function randomKey(prefix: string) {
  return `${prefix}_${crypto.randomBytes(12).toString("hex")}`;
}

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL || "admin@example.com";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Admin" }
  });

  const org = await prisma.org.create({ data: { name: "Acme Inc" } });
  await prisma.membership.create({ data: { orgId: org.id, userId: user.id, role: "OWNER" } });

  const project = await prisma.project.create({ data: { name: "Web App", orgId: org.id } });

  const env = await prisma.environment.create({
    data: {
      name: "Production",
      slug: "prod",
      publicKey: randomKey("env_pk"),
      secretKey: randomKey("env_sk"),
      projectId: project.id
    }
  });

  await prisma.flag.create({
    data: {
      key: "new-onboarding",
      name: "New Onboarding Flow",
      type: "BOOLEAN",
      enabled: true,
      variations: [true, false],
      defaultVar: 1, // false by default
      rules: [
        {
          name: "Gradual rollout",
          conditions: [],
          percentage: 25,
          serve: 0 // true
        },
        {
          name: "US only",
          conditions: [{ attr: "country", op: "eq", value: "US" }],
          serve: 0
        }
      ],
      projectId: project.id
    }
  });

  console.log("Seeded. Environment public key:", env.publicKey);
}

main().finally(() => prisma.$disconnect());
