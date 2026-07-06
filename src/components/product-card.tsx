"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  promoPrice: number;
  originalPrice: number;
  imageUrl: string;
  description: string;
  index: number;
}

export default function ProductCard({
  id,
  name,
  category,
  promoPrice,
  originalPrice,
  imageUrl,
  description,
  index,
}: ProductCardProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const discount = Math.round((1 - promoPrice / originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <Link href={`/products/${id}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-white border border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <div
              className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url(${imageUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-3 py-1 rounded-full">
                {category}
              </span>
            </div>
            {discount > 0 && (
              <div className="absolute top-3 right-3">
                <span className="text-xs font-bold bg-destructive text-white px-2.5 py-1 rounded-full">
                  -{discount}%
                </span>
              </div>
            )}
          </div>

          <div className="p-5">
            <h3 className="font-heading font-semibold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
              {name}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-lg font-bold text-primary">
                {formatPrice(promoPrice)}
              </span>
              {originalPrice > promoPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
              View Details <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
