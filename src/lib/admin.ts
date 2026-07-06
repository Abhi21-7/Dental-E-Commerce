import { auth, clerkClient } from "@clerk/nextjs/server";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "abhishekagnihotri2005@gmail.com";

export async function requireAdmin() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    const { prisma } = await import("@/lib/prisma");
    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (user?.role === "admin") return;
  } catch {}

  const client = await clerkClient();
  const clerkUser = await client.users.getUser(userId);
  const email = clerkUser.emailAddresses?.[0]?.emailAddress;

  if (email === ADMIN_EMAIL) return;

  throw new Error("Forbidden");
}
