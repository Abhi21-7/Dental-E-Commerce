"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  CalendarCheck,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/navbar";
import WhatsAppButton from "@/components/whatsapp-button";
import DemoBookingModal from "@/components/demo-booking-modal";

interface Product {
  id: string;
  name: string;
  originalPrice: number;
  promoPrice: number;
  description: string;
  specs: Record<string, string>;
  category: string;
  imageUrl: string;
}

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/products?id=${params.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        if (data && !data.error) setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-24 min-h-screen container">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="aspect-[4/3] bg-muted rounded-2xl" />
              <div className="space-y-4">
                <div className="h-6 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="h-20 bg-muted rounded w-full" />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="pt-24 min-h-screen container text-center">
          <p className="text-muted-foreground">Product not found</p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1 text-primary"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>
      </>
    );
  }

  const discount = Math.round(
    (1 - product.promoPrice / product.originalPrice) * 100
  );

  return (
    <>
      <Navbar />
      <WhatsAppButton productName={product.name} />

      <main className="pt-24 pb-20">
        <div className="container">
          <Link
            href="/#products"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Catalog
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-muted border border-border">
                <div
                  className="aspect-[4/3] bg-cover bg-center"
                  style={{ backgroundImage: `url(${product.imageUrl})` }}
                />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-3 py-1.5 rounded-full">
                    {product.category}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="absolute top-4 right-4">
                    <span className="text-sm font-bold bg-destructive text-white px-3 py-1.5 rounded-full">
                      -{discount}%
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                {product.category === "DU"
                  ? "Dental Unit"
                  : product.category === "Equipment"
                    ? "Equipment"
                    : "BHP"}
              </span>
              <h1 className="mt-2 text-3xl md:text-4xl font-heading font-bold">
                {product.name}
              </h1>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.promoPrice)}
                </span>
                {product.originalPrice > product.promoPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-6 text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="mt-8">
                <h3 className="font-heading font-semibold mb-3">
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between py-2 border-b border-border text-sm"
                    >
                      <span className="text-muted-foreground capitalize">
                        {key}
                      </span>
                      <span className="font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  href={`/checkout?productId=${product.id}`}
                  className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 text-base"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Buy Now
                </Link>
                <button
                  onClick={() => setDemoOpen(true)}
                  className="flex items-center justify-center gap-2 w-full bg-secondary text-secondary-foreground font-semibold px-8 py-3.5 rounded-full hover:bg-secondary/80 transition-all text-base border border-border"
                >
                  <CalendarCheck className="w-5 h-5" />
                  Book a Demo
                </button>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-secondary/50 border border-border">
                <p className="text-xs text-muted-foreground flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                  Genuine product with official warranty
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <DemoBookingModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        productId={product.id}
        productName={product.name}
      />
    </>
  );
}
