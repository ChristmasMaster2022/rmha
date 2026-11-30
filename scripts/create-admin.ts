import { AdminRole, PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";

function getArg(name: string): string | undefined {
  const prefix = `--${name}=`;
  const match = process.argv.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length).trim() : undefined;
}

async function main() {
  const email = (getArg("email") || process.env.ADMIN_EMAIL || "").toLowerCase();
  const password = getArg("password") || process.env.ADMIN_PASSWORD || "";
  const name = getArg("name") || process.env.ADMIN_NAME || "Адміністратор";
  const roleRaw = (getArg("role") || "SUPER_ADMIN").toUpperCase();
  const role = roleRaw === "EDITOR" ? AdminRole.EDITOR : AdminRole.SUPER_ADMIN;

  if (!email || !password || password.length < 8) {
    console.error(
      "Використання: npm run admin:create -- --email=admin@example.com --password=StrongPass123 [--name=Ім'я] [--role=SUPER_ADMIN|EDITOR]"
    );
    process.exit(1);
  }

  const prisma = new PrismaClient();
  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.adminUser.upsert({
      where: { email },
      update: { name, passwordHash, role },
      create: { email, name, passwordHash, role },
    });
    console.log(`Адміністратора збережено: ${user.email} (${user.role})`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Помилка створення адміністратора:", err);
  process.exit(1);
});
