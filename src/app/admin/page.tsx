"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Plus, ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProductCount(data.length);
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold">Admin Dashboard</h1>
      <p className="text-muted-foreground mt-1">Manage your products and catalog.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-white border border-border p-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <p className="text-3xl font-bold">{productCount}</p>
          <p className="text-sm text-muted-foreground mt-1">Total Products</p>
          <Link href="/admin/products" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <Link href="/admin/products/new" className="rounded-2xl bg-white border border-border p-6 hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-4">
            <Plus className="w-6 h-6 text-green-600" />
          </div>
          <p className="font-semibold">Add New Product</p>
          <p className="text-sm text-muted-foreground mt-1">Create a new product listing</p>
        </Link>
      </div>
    </div>
  );
}
