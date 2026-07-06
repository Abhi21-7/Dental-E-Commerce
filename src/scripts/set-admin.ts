import { prisma } from "../lib/prisma";

const email = process.argv[2] || "abhishekagnihotri2005@gmail.com";

async function main() {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.error(`User with email "${email}" not found.`);
    console.log("Make sure you've signed in at least once so Clerk syncs your user.");
    process.exit(1);
  }

  await prisma.user.update({
    where: { email },
    data: { role: "admin" },
  });

  console.log(`✅ ${email} is now an admin.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
