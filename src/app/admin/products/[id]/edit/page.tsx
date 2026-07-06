"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "@/components/product-form";
import { Loader2 } from "lucide-react";

export default function EditProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products?id=${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data && !data.error) setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!product) {
    return <p className="text-muted-foreground">Product not found.</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-6">Edit Product</h1>
      <ProductForm initialData={product as Parameters<typeof ProductForm>[0]["initialData"]} />
    </div>
  );
}
