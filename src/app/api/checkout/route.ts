import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "abhishekagnihotri2005@gmail.com";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { productId } = await request.json();

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    let user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(userId);
      const email = clerkUser.emailAddresses?.[0]?.emailAddress || "";
      user = await prisma.user.create({
        data: {
          clerkId: userId,
          name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim(),
          email,
          phone: clerkUser.phoneNumbers?.[0]?.phoneNumber || null,
          role: email === ADMIN_EMAIL ? "admin" : "user",
        },
      });
    }

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        productId: product.id,
        amount: product.promoPrice,
        paymentStatus: "pending",
      },
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card", "upi"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: product.name,
              description: product.description.slice(0, 100),
            },
            unit_amount: Math.round(product.promoPrice * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${request.nextUrl.origin}/checkout?success=true&orderId=${order.id}`,
      cancel_url: `${request.nextUrl.origin}/checkout?canceled=true`,
      customer_email: user.email,
      metadata: {
        orderId: order.id,
        productId: product.id,
        userId: user.id,
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
      orderId: order.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Checkout failed" },
      { status: 500 }
    );
  }
}
