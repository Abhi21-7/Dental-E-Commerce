"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface ProductFormProps {
  initialData?: {
    id: string;
    name: string;
    description: string;
    category: string;
    originalPrice: number;
    promoPrice: number;
    imageUrl: string;
    specs: Record<string, string>;
  };
}

const defaultSpecs = [
  { key: "voltage", value: "" },
  { key: "weight", value: "" },
  { key: "dimensions", value: "" },
];

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const isEdit = !!initialData;

  const [name, setName] = useState(initialData?.name ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [category, setCategory] = useState(initialData?.category ?? "DU");
  const [originalPrice, setOriginalPrice] = useState(String(initialData?.originalPrice ?? ""));
  const [promoPrice, setPromoPrice] = useState(String(initialData?.promoPrice ?? ""));
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl ?? "");
  const [specs, setSpecs] = useState<{ key: string; value: string }[]>(
    initialData
      ? Object.entries(initialData.specs).map(([k, v]) => ({ key: k, value: v }))
      : [...defaultSpecs]
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const addSpec = () => setSpecs([...specs, { key: "", value: "" }]);
  const removeSpec = (i: number) => setSpecs(specs.filter((_, idx) => idx !== i));
  const updateSpec = (i: number, field: "key" | "value", val: string) => {
    const next = [...specs];
    next[i][field] = val;
    setSpecs(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const specsObj: Record<string, string> = {};
    specs.forEach((s) => {
      if (s.key.trim()) specsObj[s.key.trim()] = s.value;
    });

    const body = {
      name,
      description,
      category,
      originalPrice: parseFloat(originalPrice) || 0,
      promoPrice: parseFloat(promoPrice) || 0,
      imageUrl,
      specs: specsObj,
    };

    try {
      const res = isEdit
        ? await fetch(`/api/admin/products/${initialData!.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          })
        : await fetch("/api/admin/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });

      if (!res.ok) throw new Error("Failed to save product");
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Failed to save product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Product Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring">
            <option value="DU">Dental Unit</option>
            <option value="Equipment">Equipment</option>
            <option value="BHP">BHP</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Original Price (INR)</label>
          <input type="number" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} required min="0"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Promo Price (INR)</label>
          <input type="number" value={promoPrice} onChange={(e) => setPromoPrice(e.target.value)} required min="0"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring resize-none" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium">Technical Specifications</label>
          <button type="button" onClick={addSpec}
            className="text-xs text-primary font-medium hover:underline">+ Add Spec</button>
        </div>
        <div className="space-y-2">
          {specs.map((spec, i) => (
            <div key={i} className="flex gap-2 items-start">
              <input placeholder="Key (e.g. voltage)" value={spec.key} onChange={(e) => updateSpec(i, "key", e.target.value)}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
              <input placeholder="Value (e.g. 220V)" value={spec.value} onChange={(e) => updateSpec(i, "value", e.target.value)}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-ring" />
              {specs.length > 1 && (
                <button type="button" onClick={() => removeSpec(i)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors text-sm">Remove</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={submitting}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-2.5 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50 text-sm">
          {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : isEdit ? "Update Product" : "Create Product"}
        </button>
        <button type="button" onClick={() => router.back()}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
      </div>
    </form>
  );
}
