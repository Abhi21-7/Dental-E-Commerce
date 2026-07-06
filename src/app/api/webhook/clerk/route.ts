import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "abhishekagnihotri2005@gmail.com";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const { type, data } = payload;

  try {
    if (type === "user.created") {
      const email = data.email_addresses?.[0]?.email_address || "";
      await prisma.user.upsert({
        where: { clerkId: data.id },
        update: {
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email,
          phone: data.phone_numbers?.[0]?.phone_number || null,
          role: email === ADMIN_EMAIL ? "admin" : "user",
        },
        create: {
          clerkId: data.id,
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email,
          phone: data.phone_numbers?.[0]?.phone_number || null,
          role: email === ADMIN_EMAIL ? "admin" : "user",
        },
      });
    }

    if (type === "user.updated") {
      await prisma.user.update({
        where: { clerkId: data.id },
        data: {
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email: data.email_addresses?.[0]?.email_address || "",
          phone: data.phone_numbers?.[0]?.phone_number || null,
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
