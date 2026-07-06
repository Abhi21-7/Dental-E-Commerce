import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "abhishekagnihotri2005@gmail.com";

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (!user) {
    return NextResponse.json({ error: "User not found in DB" }, { status: 404 });
  }

  if (user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Email not authorized as admin" }, { status: 403 });
  }

  await prisma.user.update({
    where: { clerkId: userId },
    data: { role: "admin" },
  });

  return NextResponse.json({ success: true, email: user.email });
}
