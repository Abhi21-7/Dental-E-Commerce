"use client";

import { useEffect, useState } from "react";
import { useAuth, UserButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  Package,
  CalendarCheck,
  Clock,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Link from "next/link";

interface Order {
  id: string;
  amount: number;
  paymentStatus: string;
  createdAt: string;
  product: { name: string; imageUrl: string; category: string };
}

interface DemoBooking {
  id: string;
  scheduledDate: string;
  status: string;
  createdAt: string;
  product: { name: string; imageUrl: string };
}

export default function DashboardPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/");
      return;
    }
  }, [isLoaded, isSignedIn, router]);

  useEffect(() => {
    if (!isSignedIn) return;

    Promise.all([
      fetch("/api/checkout/orders")
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
      fetch("/api/demo-booking")
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ]).then(([ordersData, bookingsData]) => {
      if (Array.isArray(ordersData)) setOrders(ordersData);
      if (Array.isArray(bookingsData)) setBookings(bookingsData);
      setLoading(false);
    });
  }, [isSignedIn]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <header className="bg-white border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="font-heading font-bold text-lg">
            Natural <span className="text-primary">Dental</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <UserButton
              appearance={{
                elements: { avatarBox: "w-8 h-8" },
              }}
            />
          </div>
        </div>
      </header>

      <div className="container py-8">
        <h1 className="text-2xl font-heading font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Manage your orders and demo schedules
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-heading font-semibold">My Orders</h2>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-2xl bg-white border border-border p-8 text-center">
                <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No orders yet</p>
                <Link
                  href="/#products"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-primary font-medium"
                >
                  Start Shopping <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl bg-white border border-border p-4 flex items-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-xl bg-muted bg-cover bg-center shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {order.product.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatPrice(order.amount)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        order.paymentStatus === "settlement"
                          ? "bg-green-100 text-green-700"
                          : order.paymentStatus === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.paymentStatus === "settlement"
                        ? "Paid"
                        : order.paymentStatus === "pending"
                          ? "Pending"
                          : "Failed"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4">
              <CalendarCheck className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-heading font-semibold">
                Demo Schedule
              </h2>
            </div>

            {bookings.length === 0 ? (
              <div className="rounded-2xl bg-white border border-border p-8 text-center">
                <CalendarCheck className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No demo bookings yet</p>
                <Link
                  href="/#products"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-primary font-medium"
                >
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-2xl bg-white border border-border p-4 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {booking.product.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(booking.scheduledDate), "EEEE, MMMM d, yyyy", { locale: enUS })}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {booking.status === "confirmed"
                        ? "Confirmed"
                        : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
