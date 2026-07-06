"use client";

import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import Navbar from "@/components/navbar";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get("productId");
  const success = searchParams.get("success");
  const canceled = searchParams.get("canceled");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    success === "true" ? "success" : canceled === "true" ? "error" : "idle"
  );
  const [product, setProduct] = useState<{ name: string; promoPrice: number } | null>(null);

  useEffect(() => {
    if (!productId) return;
    fetch(`/api/products?id=${productId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        if (data && !data.error) setProduct(data);
      })
      .catch(() => {});
  }, [productId]);

  const handleCheckout = async () => {
    if (!productId) return;
    setLoading(true);
    setStatus("loading");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });

      if (!res.ok) throw new Error("Checkout failed");

      const { url } = await res.json();

      if (url) {
        window.location.href = url;
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <main className="pt-24 min-h-screen">
      <div className="container max-w-lg">
        {status === "success" ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-heading font-bold">
              Payment Successful!
            </h1>
            <p className="mt-3 text-muted-foreground">
              Thank you for your purchase. Our team will process your order shortly.
            </p>
            <button
              onClick={() => router.push("/dashboard")}
              className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full"
            >
              View Dashboard
            </button>
          </div>
        ) : status === "error" ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-2xl font-heading font-bold">
              Payment Failed / Canceled
            </h1>
            <p className="mt-3 text-muted-foreground">
              Please try again or contact our support team.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="py-10">
            <h1 className="text-2xl font-heading font-bold">Checkout</h1>
            <p className="mt-2 text-muted-foreground">
              Complete your payment
            </p>

            {product && (
              <div className="mt-8 p-6 rounded-2xl bg-white border border-border">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Product</p>
                    <p className="font-semibold">{product.name}</p>
                  </div>
                  <p className="text-lg font-bold text-primary">
                    {formatPrice(product.promoPrice)}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary">
                    {formatPrice(product.promoPrice)}
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={loading || !product}
              className="mt-6 w-full bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-full hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Pay with Stripe"
              )}
            </button>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              Payments processed securely by Stripe — Card, UPI & NetBanking
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
      }>
        <CheckoutContent />
      </Suspense>
    </>
  );
}
